'use strict';

const { parse } = require('csv-parse/sync');

const {
  IGNORED_PUBLIC_DATA_KEYS,
  SYSTEM_PUBLIC_DATA_KEYS,
  TEMPLATE_PUBLIC_DATA_KEYS,
} = require('./publicDataKeys');
const {
  CATEGORY_KEYS,
  buildFieldOptions,
  describeValues,
  resolveCategoryPath,
  resolveOption,
} = require('./listingFieldOptions');

// Without a Console asset, values are still checked against the code-defined
// fields (color, all_sizes, brand).
const CODE_FIELD_OPTIONS = buildFieldOptions([]);

// Spanish column names accepted from the Archivo Vintach templates. Keys are
// trimmed header strings; values are canonical English column names. Two header
// dialects are supported:
//  1. The Google Sheets export ("Título", "Imagen 1: Frontal*", …).
//  2. The operator-facing CSV template PLANTILLA_CARGA_MASIVA.csv
//     ("Nombre de Producto*", "Nombre imagen 1*", …) — note the "*" required-field
//     markers are part of the literal header and must be matched verbatim.
const COLUMN_ALIASES = {
  // --- Google Sheets export dialect ---
  Título: 'title',
  Descripción: 'description',
  'Precio Venta (mxn)': 'price',
  'Precio Original (opcional)': 'pd_originalPrice',
  // Optional, as above: an empty cell or a missing column leaves no original price.
  'Precio Original': 'pd_originalPrice',
  'Precio Original (MXN)': 'pd_originalPrice',
  'Imagen 1: Frontal*': 'image_front',
  'Imagen 2: Posterior*': 'image_back',
  // GS labels slot 3 "Detalle" but the system calls it "horizontal" (landscape orientation)
  'Imagen 3: Detalle*': 'image_horizontal',
  'Imagen 4: opcional': 'image_details',
  Categoría: 'pd_categoryLevel1',
  'Subcategoría 1': 'pd_categoryLevel2',
  'Subcategoría 2': 'pd_categoryLevel3',
  Color: 'pd_color',
  Talla: 'pd_all_sizes',
  Marca: 'pd_brand',
  Genero: 'pd_genero',
  Estado: 'pd_estado',
  Estilo: 'pd_estilo',
  // Author override column. `user_id` is the canonical admin-facing name; the
  // older `author_id` / "ID Vendedor" headers remain accepted as aliases.
  user_id: 'author_id',
  'ID Vendedor': 'author_id',

  // --- Operator CSV template (PLANTILLA_CARGA_MASIVA.csv) dialect ---
  'Nombre de Producto*': 'title',
  'Descripción*': 'description',
  'Precio Venta (MXN)*': 'price',
  'Marca*': 'pd_brand',
  'Género*': 'pd_genero',
  Subcategoría: 'pd_categoryLevel2',
  Temporada: 'pd_temporada',
  'Nombre imagen 1*': 'image_front',
  'Nombre imagen 2': 'image_back',
  'Nombre imagen 3': 'image_horizontal',
  'Nombre imagen 4': 'image_details',

  // --- Current seller template (PLANTILLA_CARGA_MASIVA.csv) dialect ---
  // Headers are the public-data field names with a `pub_` prefix (handled by the
  // prefix logic below, no alias needed) plus numbered image columns.
  imagen_1: 'image_front',
  imagen_2: 'image_back',
  imagen_3: 'image_horizontal',
  imagen_4: 'image_details',
};

const REQUIRED_COLUMNS = ['title', 'price', 'description'];
// Images are optional. A row that references no image at all is imported with the
// bundled placeholder (see importWorker/placeholderImage); a row that names a file
// is still required to have that file present in the ZIP.
const IMAGE_COLUMNS = ['image_front', 'image_back', 'image_horizontal', 'image_details'];
const MAX_ROWS = 100;
const RESERVED_PD_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
// Public-data columns are recognised by either prefix: `pub_` (the search-param
// convention used by the current seller template) or the legacy `pd_`. The prefix
// is stripped to get the publicData key (e.g. pub_color / pd_color -> color).
const PUBLIC_DATA_PREFIXES = ['pub_', 'pd_'];
// Fields defined as multi-enum in the Console — single values are wrapped in arrays
// so the Sharetribe API always receives an array for these fields. Used only for a
// field with no option set (fieldOptions carries its own schemaType).
const MULTI_ENUM_PD_FIELDS = new Set(['color', 'all_sizes', 'estilo']);

/**
 * Remap Spanish column headers exported by the Google Sheets template to their
 * canonical English equivalents. Rows with English headers pass through unchanged.
 */
function normalizeColumns(rows) {
  if (rows.length === 0) return rows;
  const hasAlias = Object.keys(rows[0]).some(k => k.trim() in COLUMN_ALIASES);
  if (!hasAlias) return rows;
  return rows.map(row => {
    const out = {};
    for (const [k, v] of Object.entries(row)) {
      const canonical = COLUMN_ALIASES[k.trim()];
      out[canonical !== undefined ? canonical : k.trim()] = v;
    }
    return out;
  });
}

/**
 * Parse a human-entered price into a number. Strips any currency token (e.g.
 * "$", "MXN") and thousands separators (commas), then treats the remainder as a
 * decimal number. Examples: "$4,500.00" -> 4500, "$1,000" -> 1000, "$99.50" ->
 * 99.5. Returns NaN when no numeric value remains.
 */
function parsePrice(raw) {
  if (raw == null) return NaN;
  // Keep only digits, dot and minus — removes "$", currency words, commas, spaces.
  const cleaned = String(raw).replace(/[^0-9.-]/g, '');
  if (!/\d/.test(cleaned)) return NaN;
  return parseFloat(cleaned);
}

/**
 * Build a reverse lookup from canonical column name -> the original header the
 * operator actually typed. This lets validation errors name the real CSV column
 * (e.g. "Nombre imagen 1*" or "imagen_1") instead of the internal canonical key
 * ("image_front"). It is built from the raw parsed records *before*
 * normalizeColumns() rewrites the keys. The first header mapping to a given
 * canonical name wins.
 */
function buildHeaderMap(records) {
  const map = {};
  if (records.length === 0) return map;
  for (const header of Object.keys(records[0])) {
    const trimmed = header.trim();
    const canonical = COLUMN_ALIASES[trimmed] || trimmed;
    if (!(canonical in map)) map[canonical] = trimmed;
  }
  return map;
}

/**
 * Parse a CSV buffer and return structured rows plus a header map.
 * Throws on parse errors.
 *
 * Returns { rows, headerMap }:
 *  - rows: records with canonical column keys (see normalizeColumns).
 *  - headerMap: canonical name -> the original header the operator typed, used
 *    by validateRows to surface real column names in error messages.
 */
function parseCsv(buffer) {
  const records = parse(buffer, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
    bom: true,
  });
  return { rows: normalizeColumns(records), headerMap: buildHeaderMap(records) };
}

/**
 * Validate parsed CSV rows against required columns and image references.
 *
 * authorOptions resolves each row's listing author and labels error columns:
 *  - currentUserId: the signed-in user; listings default to this author.
 *  - allowAuthorOverride: when true (admin uploads), a row's `user_id`/`author_id`
 *    column overrides the author. When false, any override value is rejected.
 *  - headerMap: canonical name -> original CSV header (from parseCsv), so errors
 *    name the column the operator actually typed (e.g. "imagen_1", not
 *    "image_front"). Optional; falls back to the canonical name when absent.
 *
 * ignoreImages (default false) drops the image columns entirely and flags every
 * row for the placeholder. Set for a bare-CSV upload, which carries no images at
 * all: a filename the operator typed cannot be resolved either way, so it is
 * discarded rather than reported as missing.
 *
 * minimumPriceSubunits (default 0 = no floor) rejects a row priced below the
 * marketplace minimum listing price, the same floor the listing form enforces.
 * The caller resolves it from Console (api-util/listingMinimumPrice).
 *
 * allowedPublicDataKeys (default: the template columns) is the set of publicData
 * keys a `pub_*`/`pd_*` column may write. The caller resolves it from Console
 * (listingImportConfig.resolveListingImportConfig). A system key such as
 * `listingType` is rejected even if the set contains it.
 *
 * fieldOptions (default: the code-defined fields) maps an enum/multi-enum
 * publicData key to its options (listingFieldOptions.buildFieldOptions). A value
 * may be the option key or its label, in any case and with or without accents;
 * the key is stored. Anything else is a row error.
 *
 * categoryTree (default: none) is the Console category tree
 * (listingFieldOptions.buildCategoryTree). When it has categories, every row
 * needs a category path down to a category without subcategories, as in the
 * listing wizard; ids or names are accepted and ids are stored. Callers resolve
 * both from Console (listingImportConfig.resolveListingImportConfig).
 *
 * Returns { valid: boolean, rows: Array, errors: Array<string> }
 */
function validateRows(rows, imageMap, authorOptions = {}) {
  const {
    currentUserId = null,
    allowAuthorOverride = false,
    headerMap = {},
    ignoreImages = false,
    minimumPriceSubunits = 0,
    allowedPublicDataKeys = TEMPLATE_PUBLIC_DATA_KEYS,
    fieldOptions = CODE_FIELD_OPTIONS,
    categoryTree = [],
  } = authorOptions;
  // Show the operator the actual CSV column header they typed rather than the
  // internal canonical key.
  const label = col => headerMap[col] || col;
  const errors = [];

  if (rows.length === 0) {
    errors.push('El archivo CSV está vacío.');
    return { valid: false, rows: [], errors };
  }

  if (rows.length > MAX_ROWS) {
    errors.push(`El CSV tiene ${rows.length} filas. El máximo es ${MAX_ROWS}.`);
    return { valid: false, rows: [], errors };
  }

  // Check required columns exist in first row keys
  const columns = Object.keys(rows[0]);
  for (const col of REQUIRED_COLUMNS) {
    if (!columns.includes(col)) {
      errors.push(`Falta la columna obligatoria: "${col}".`);
    }
  }
  if (errors.length > 0) {
    return { valid: false, rows: [], errors };
  }

  // publicData column policy, checked once per column. A column that is empty in
  // every row writes nothing, so it is ignored like any other empty column.
  for (const column of new Set(rows.flatMap(r => Object.keys(r)))) {
    const prefix = PUBLIC_DATA_PREFIXES.find(p => column.startsWith(p));
    if (!prefix) continue;
    const pdKey = column.slice(prefix.length);
    if (RESERVED_PD_KEYS.has(pdKey)) continue; // reported per row below
    if (IGNORED_PUBLIC_DATA_KEYS.has(pdKey)) continue; // dropped per row below
    const hasValue = rows.some(r => r[column] != null && String(r[column]).trim() !== '');
    if (!hasValue) continue;
    if (SYSTEM_PUBLIC_DATA_KEYS.has(pdKey)) {
      errors.push(
        `La columna "${label(
          column
        )}" la asigna el sistema y no se puede importar. Elimina la columna.`
      );
    } else if (!allowedPublicDataKeys.has(pdKey)) {
      errors.push(
        `La columna "${label(
          column
        )}" no corresponde a ningún campo de anuncio configurado. Elimina la columna o revisa el nombre.`
      );
    }
  }
  if (errors.length > 0) {
    return { valid: false, rows: [], errors };
  }

  // Validate each row
  const processedRows = rows.map((row, i) => {
    const rowNum = i + 1; // 1-indexed data rows
    const rowErrors = [];

    // Required fields
    if (!row.title || row.title.trim() === '') {
      rowErrors.push(`Fila ${rowNum}: "${label('title')}" está vacío.`);
    }
    if (!row.description || row.description.trim() === '') {
      rowErrors.push(`Fila ${rowNum}: "${label('description')}" está vacío.`);
    }

    // Price validation
    const price = parsePrice(row.price);
    if (isNaN(price) || price <= 0) {
      rowErrors.push(
        `Fila ${rowNum}: "${label('price')}" debe ser un número positivo, se recibió "${
          row.price
        }".`
      );
    } else if (Math.round(price * 100) < minimumPriceSubunits) {
      // Same subunit conversion the import worker uses for the listing price.
      const minimum = (minimumPriceSubunits / 100).toFixed(2);
      rowErrors.push(
        `Fila ${rowNum}: "${label('price')}" debe ser al menos $${minimum}, se recibió "${
          row.price
        }".`
      );
    }

    // Original price validation. The column is optional, but a value that does
    // not exceed the sale price is never displayed (OrderPanel and the listing
    // cards only render a "was" price above the price), so importing one would
    // silently store a value the marketplace ignores.
    // Either prefix reaches publicData, so accept both spellings here.
    const originalPriceKey = ['pd_originalPrice', 'pub_originalPrice'].find(
      key => row[key] != null && String(row[key]).trim() !== ''
    );
    let originalPrice = NaN;
    if (originalPriceKey) {
      const rawOriginalPrice = row[originalPriceKey];
      originalPrice = parsePrice(rawOriginalPrice);
      if (isNaN(originalPrice) || originalPrice <= 0) {
        rowErrors.push(
          `Fila ${rowNum}: "${label(
            originalPriceKey
          )}" debe ser un número positivo, se recibió "${rawOriginalPrice}".`
        );
      } else if (!isNaN(price) && originalPrice <= price) {
        rowErrors.push(
          `Fila ${rowNum}: "${label(
            originalPriceKey
          )}" (${originalPrice}) debe ser mayor que "${label('price')}" (${price}).`
        );
      }
    }

    // Image filename validation. No image column is required; whichever slots the
    // operator filled must resolve to a file that is actually in the ZIP. A
    // bare-CSV upload skips this altogether (ignoreImages).
    const imageSlots = {};
    for (const col of ignoreImages ? [] : IMAGE_COLUMNS) {
      const filename = row[col];
      if (filename && filename.trim() !== '') {
        const trimmed = filename.trim();
        if (!imageMap.has(trimmed)) {
          rowErrors.push(
            `Fila ${rowNum}: La imagen "${trimmed}" (${label(
              col
            )}) no se encontró en los archivos subidos.`
          );
        }
        const slotKey = col.replace('image_', ''); // image_front -> front
        imageSlots[slotKey] = trimmed;
      }
    }

    // Extract publicData from pub_*/pd_* columns. Use a null-prototype object and
    // reject reserved keys to prevent prototype pollution from CSV headers.
    const publicData = Object.create(null);
    // publicData key -> the column it was read from, for error messages.
    const sourceColumn = Object.create(null);
    for (const [key, value] of Object.entries(row)) {
      const prefix = PUBLIC_DATA_PREFIXES.find(p => key.startsWith(p));
      if (prefix && value && value.trim() !== '') {
        const pdKey = key.slice(prefix.length); // pub_color / pd_color -> color
        if (RESERVED_PD_KEYS.has(pdKey)) {
          rowErrors.push(
            `Fila ${rowNum}: La columna publicData "${key}" usa una clave reservada y se omitió.`
          );
          continue;
        }
        if (IGNORED_PUBLIC_DATA_KEYS.has(pdKey)) continue; // e.g. pub_tags — no longer imported
        sourceColumn[pdKey] = key;
        const trimmed = value.trim();
        const field = fieldOptions.get(pdKey);
        if (CATEGORY_KEYS.includes(pdKey)) {
          publicData[pdKey] = trimmed; // resolved as a path below
        } else if (field) {
          // Enum field: every value must be one of its options; the key is stored.
          const rawValues = trimmed
            .split('|')
            .map(v => v.trim())
            .filter(v => v !== '');
          if (field.schemaType === 'enum' && rawValues.length > 1) {
            rowErrors.push(
              `Fila ${rowNum}: "${label(key)}" admite un solo valor, se recibió "${trimmed}".`
            );
            continue;
          }
          const resolved = [];
          for (const raw of rawValues) {
            const match = resolveOption(field, raw);
            if (match.value) {
              if (!resolved.includes(match.value)) resolved.push(match.value);
            } else if (match.ambiguous) {
              rowErrors.push(
                `Fila ${rowNum}: "${label(
                  key
                )}": "${raw}" coincide con varias opciones (${match.ambiguous.join(
                  ', '
                )}). Usa la clave de la opción.`
              );
            } else {
              rowErrors.push(
                `Fila ${rowNum}: "${label(
                  key
                )}": "${raw}" no es una opción válida. Valores válidos: ${describeValues(
                  field.values
                )}.`
              );
            }
          }
          if (resolved.length > 0) {
            publicData[pdKey] = field.schemaType === 'enum' ? resolved[0] : resolved;
          }
        } else if (trimmed.includes('|')) {
          // Pipe-separated → always an array
          publicData[pdKey] = trimmed.split('|').map(v => v.trim());
        } else if (MULTI_ENUM_PD_FIELDS.has(pdKey)) {
          // Multi-enum fields: single value must also be an array
          publicData[pdKey] = [trimmed];
        } else {
          publicData[pdKey] = trimmed;
        }
      }
    }

    // Categories: the three columns must form a path in the Console tree. The
    // resolved ids replace whatever was typed; levels the path does not reach
    // are left unset.
    if (categoryTree.length > 0) {
      const { values, errors: categoryErrors } = resolveCategoryPath(
        categoryTree,
        CATEGORY_KEYS.map(k => publicData[k]),
        level => label(sourceColumn[CATEGORY_KEYS[level]] || `pub_${CATEGORY_KEYS[level]}`)
      );
      categoryErrors.forEach(e => rowErrors.push(`Fila ${rowNum}: ${e}`));
      CATEGORY_KEYS.forEach(k => {
        if (values[k]) publicData[k] = values[k];
        else delete publicData[k];
      });
    }

    // Store the original price as the parsed number. Operators type it the same
    // way as the sale price ("$1,000.00"), which the import worker would
    // otherwise re-parse with parseFloat — dropping that value and turning
    // "1,000" into 1.
    if (originalPriceKey && publicData.originalPrice != null && !isNaN(originalPrice)) {
      publicData.originalPrice = originalPrice;
    }

    // Geolocation
    const lat = row.location_lat ? parseFloat(row.location_lat) : null;
    const lng = row.location_lng ? parseFloat(row.location_lng) : null;
    if ((lat !== null && isNaN(lat)) || (lng !== null && isNaN(lng))) {
      rowErrors.push(`Fila ${rowNum}: Valores de geolocalización inválidos.`);
    }

    // Stock — explicit validation: empty defaults to 1, otherwise must be a non-negative integer.
    const rawStock = row.stock == null ? '' : String(row.stock).trim();
    let stock = 1;
    if (rawStock !== '') {
      const parsedStock = Number(rawStock);
      if (!Number.isInteger(parsedStock) || parsedStock < 0) {
        rowErrors.push(
          `Fila ${rowNum}: "${label('stock')}" debe ser un número entero no negativo, se recibió "${
            row.stock
          }".`
        );
      } else {
        stock = parsedStock;
      }
    }

    // Author resolution: default to the signed-in user. A `user_id`/`author_id`
    // override is honoured only for admin uploads; otherwise it is rejected so a
    // regular user can never create listings under someone else's account.
    const rawAuthorId = (row.author_id || '').trim();
    if (rawAuthorId && !allowAuthorOverride && rawAuthorId !== currentUserId) {
      rowErrors.push(
        `Fila ${rowNum}: La sustitución de "user_id" no está permitida para tu cuenta. Elimina la columna.`
      );
    }
    const authorId = allowAuthorOverride && rawAuthorId ? rawAuthorId : currentUserId || '';

    errors.push(...rowErrors);

    return {
      rowNum,
      title: (row.title || '').trim(),
      description: (row.description || '').trim(),
      price: isNaN(price) ? 0 : price,
      currency: (row.currency || 'MXN').trim().toUpperCase(),
      authorId,
      publish: (row.publish || 'yes').trim().toLowerCase() !== 'no',
      stock,
      shippingEnabled: (row.shipping_enabled || 'true').trim().toLowerCase() !== 'false',
      pickupEnabled: (row.pickup_enabled || 'false').trim().toLowerCase() === 'true',
      locationAddress: (row.location_address || '').trim(),
      lat,
      lng,
      imageSlots,
      // A row that names no image at all gets the bundled placeholder at import time.
      usePlaceholderImage: Object.keys(imageSlots).length === 0,
      publicData,
    };
  });

  return {
    valid: errors.length === 0,
    rows: processedRows,
    errors,
  };
}

module.exports = { parseCsv, validateRows, normalizeColumns, buildHeaderMap, COLUMN_ALIASES };
