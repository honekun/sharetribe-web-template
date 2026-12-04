# Bulk Listing Importer

Tool for creating multiple marketplace listings at once, from either a `.zip` holding a CSV plus the
listing images, or a bare `.csv` on its own. Available at `/admin/bulk-import`.

The active seller page intentionally exposes the simpler bare-CSV flow: open the generated template,
complete it, then select or drop the CSV. Selecting a valid CSV starts the import immediately. The
previous ZIP/CSV interface remains preserved in `BulkImportPageV2.js`, but is not routed. The server
API continues to accept both formats for integrations and a possible future UI.

Any signed-in user can bulk-import listings **for themselves** — every listing is created with the
current user as its author. "Admin" users (emails listed in `BULK_IMPORT_OPERATOR_EMAILS`) may add a
`user_id` column to the CSV to create listings on behalf of other users.

---

## Quick Start

1. **Set environment variables** (see [Environment Variables](#environment-variables))
2. Start the dev server: `yarn run dev`
3. Navigate to `/admin/bulk-import`
4. Sign in (any user able to create listings); listings will be authored to you
5. Click "Open template" to download the generated CSV and fill it in
6. Select or drop the completed `.csv`, or a `.zip` with the CSV and its photos; the import starts
   immediately. The page's file input and `pickFile` accept both extensions and refuse anything else
7. Monitor progress. Listings created through the bare-CSV flow receive the bundled placeholder
   image, which can be replaced later

---

## Architecture

```
Browser (BulkImportPage)             Server (Express)
  |                                    |
  |-- Current session --------------> POST /api/bulk-import/authorize
  |                                    |-- Verify Sharetribe session (any signed-in user)
  |                                    |-- Return short-lived action token + isAdmin flag
  |                                    |
  |-- FormData(zipFile = CSV) -----> POST /api/bulk-import/start
  |                                    |-- Verify session + X-Bulk-Import-Token
  |                                    |-- Classify CSV/ZIP; extract ZIP when needed
  |                                    |-- Parse CSV, validate rows
  |                                    |-- Start async worker
  |                                    |-- Return { jobId } (HTTP 202)
  |                                    |
  |-- Poll every 2s ----------------> GET /api/bulk-import/status/:jobId
  |                                    |-- Return progress, results, errors
  |                                    |
  |-- Generated template (unlinked) -> GET /api/bulk-import/template
  |                                    |-- Return generated CSV + example row
```

The "Open template" button links to a shared Google Drive template
(`TEMPLATE_URL` in `BulkImportPage.js`, currently `https://drive.google.com/file/d/1W0g58WNilLwQAmLlJvxjkK2YGwqvrQ5a/view?usp=sharing`) and opens it in a new tab
(`target="_blank"`), so an in-progress import page is never replaced. The file is maintained by hand
in Drive: when listing fields, enum options or categories change, update it there as well, and keep
its link shared as "anyone with the link". The public `GET /api/bulk-import/template` endpoint still
generates a CSV with the current machine headers and one valid example row
(`server/api/bulk-import/index.js`) and remains available, but the page no longer links to it.

Processing is **asynchronous** so uploads do not depend on a hosting platform's HTTP request
timeout. The server accepts the upload, returns a job ID immediately, and processes rows in the
background. The client polls for status updates.

### Worker Flow (per CSV row, sequential)

0. Before the first row, look up each author's earlier imports (see
   [Row idempotency and recovery](#row-idempotency-and-recovery)). A row already imported completely
   is skipped; one an earlier attempt left half-done is resumed at step 3.
1. Upload images in slot order (`front` → `back` → `horizontal` → `details`) via Integration SDK
   `images.upload()`. A row that references no image at all uploads the bundled placeholder instead
   (`placeholderImage.js`) as its single image, and is stamped `publicData.avPlaceholderImage: true`
2. Create listing via Integration SDK `listings.create()` with author relationship, in state
   **`pendingApproval`** (hidden from buyers) and stamped `metadata.avBulkImport: { key, complete:
   false }`. The Integration API creates only `published` or `pendingApproval` listings.
3. Set stock via Integration SDK `stock.compareAndSet()` (only when `stock > 0` and the listing has
   no stock yet)
4. Approve via `listings.approve()` (`pendingApproval` → `published`)
5. Close via `listings.close()` when the `publish` column is `no`
6. Mark complete via `listings.update()` (`metadata.avBulkImport.complete: true`). A failure here
   is logged, not reported: the listing is already correct
7. 500ms delay before next row (rate limiting)

Rows are processed sequentially. If a row fails, the error is recorded and processing continues with
the next row. Rows that timed out are reconciled after the last row.

---

## Upload formats

The active browser UI (`BulkImportPage`) accepts both upload shapes — its file picker takes `.csv`
and `.zip` — as do the `/start` API and the preserved, unrouted `BulkImportPageV2`:

| Upload | Contents                                | Images                                                              |
| ------ | --------------------------------------- | ------------------------------------------------------------------- |
| `.zip` | Exactly one CSV + the referenced images | Resolved by filename; a name missing from the ZIP is an error       |
| `.csv` | The spreadsheet alone (max 5 MB)        | None — image columns are ignored and every row gets the placeholder |

Both arrive on the same `zipFile` multipart field and are told apart by extension (`classifyUpload`
in `index.js`, which also sanity-checks the MIME type — spreadsheets send anything from `text/csv`
to `application/vnd.ms-excel`). A bare CSV skips `extractZip` altogether, so the archive rules below
and the per-tier ZIP-size and image-count caps do not apply to it; the row cap, hourly rate limit,
and both concurrency guards still do.

### ZIP File Structure

The uploaded ZIP must contain exactly one CSV file and every image file its CSV references. Images
may be placed in subdirectories — they are matched by filename only (basename), not by path. A ZIP
with no images at all is valid: each row then gets the placeholder.

#### Example layout

```
listings.zip
├── listings.csv          # The one required CSV (any name, any depth)
├── front_dress.jpg
├── back_dress.jpg
├── photos/
│   ├── jacket_front.jpg
│   ├── jacket_back.jpg
│   └── jacket_horizontal.jpg
└── details/
    └── jacket_details.jpg
```

#### ZIP validation rules

The server validates the ZIP before starting any import. All checks run synchronously and return
HTTP 400 if they fail.

| Rule                   | Requirement                                                                                                         |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Valid archive          | File must be a valid `.zip` format                                                                                  |
| Exactly one CSV        | ZIP must contain exactly one `.csv` file (case-insensitive extension)                                               |
| Unique image basenames | Two images cannot share the same filename even in different directories                                             |
| No path traversal      | Entry names must not contain `..` as a path segment (e.g. `../../etc/passwd`)                                       |
| Entry count            | Maximum 401 entries total (1 CSV + 400 images)                                                                      |
| Non-empty CSV          | The CSV file inside the ZIP cannot be zero bytes                                                                    |
| Image magic bytes      | Each image's bytes must match its extension (JPEG/PNG/WebP) — renamed non-images are rejected (`imageValidator.js`) |
| Max ZIP size           | Tier upload cap: 20 MB standard, 50 MB admin, enforced by Multer while reading — see [Limits](#limits)              |

macOS `__MACOSX/` metadata directories and `._` resource fork files are silently ignored.

In addition to these archive-level checks, **per-user tiered limits** (ZIP size, image count, row
count, imports-per-hour, upload attempts) are enforced after authentication, and the concurrency and
hourly checks run before the upload is read — see [Limits](#limits).

---

## Environment Variables

| Variable                               | Required | Description                                                                                                                                                                                    |
| -------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BULK_IMPORT_OPERATOR_EMAILS`          | No       | Comma-separated emails of "admin" users. Admins may set a CSV `user_id` column to author listings on behalf of other users. Not an access gate — any signed-in user can import for themselves. |
| `BULK_IMPORT_LISTING_TYPE`             | No       | Listing type identifier. Default: `product-selling`                                                                                                                                            |
| `BULK_IMPORT_TRANSACTION_ALIAS`        | No       | Transaction process alias. Default: `default-purchase/release-1`                                                                                                                               |
| `BULK_IMPORT_UNIT_TYPE`                | No       | Unit type for pricing. Default: `item`                                                                                                                                                         |
| `SHARETRIBE_INTEGRATION_CLIENT_ID`     | Yes      | Sharetribe Integration API client ID (shared with AV-noti event poller).                                                                                                                       |
| `SHARETRIBE_INTEGRATION_CLIENT_SECRET` | Yes      | Sharetribe Integration API client secret.                                                                                                                                                      |

Add these to `.env.development` for local development and to Heroku/Render config vars for deployed
environments.

### Example `.env.development` additions

```sh
# Optional: emails of admin users who may set a CSV `user_id` column.
BULK_IMPORT_OPERATOR_EMAILS=admin@example.com
BULK_IMPORT_LISTING_TYPE=product-selling
BULK_IMPORT_TRANSACTION_ALIAS=default-purchase/release-1
BULK_IMPORT_UNIT_TYPE=item
```

---

## CSV Format

### Required Columns

| Column        | Type   | Description                                                                                                                                                                                                                                         |
| ------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`       | string | Listing title. Cannot be empty.                                                                                                                                                                                                                     |
| `description` | string | Listing description. Cannot be empty.                                                                                                                                                                                                               |
| `price`       | number | Price in major currency units (e.g., `450.00` for 450 MXN). Must be positive and at least the Console minimum listing price (`/transactions/minimum-transaction-size.json`, read by `server/api-util/listingMinimumPrice.js`; falls back to `2000` subunits like the client). A leading currency token and thousands separators are stripped automatically, so `$4,500.00` → `4500` and `$99.50` → `99.5` (the remaining `.` is the decimal point). |

### Optional Core Columns

| Column             | Type             | Default      | Description                                                                                                                                                                                        |
| ------------------ | ---------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `user_id`          | UUID string      | current user | Admin-only. Sharetribe user UUID to author the listing on behalf of. Ignored (and rejected) for non-admin uploads; everyone else authors to themselves. `author_id` is accepted as a legacy alias. |
| `currency`         | string           | `MXN`        | ISO 4217 currency code.                                                                                                                                                                            |
| `publish`          | `yes` / `no`     | `yes`        | Publish immediately or leave as closed.                                                                                                                                                            |
| `shipping_enabled` | `true` / `false` | `true`       | Enable shipping delivery.                                                                                                                                                                          |
| `pickup_enabled`   | `true` / `false` | `false`      | Enable pickup delivery.                                                                                                                                                                            |
| `location_address` | string           | _(empty)_    | Human-readable address.                                                                                                                                                                            |
| `location_lat`     | number           | _(empty)_    | Latitude for geolocation.                                                                                                                                                                          |
| `location_lng`     | number           | _(empty)_    | Longitude for geolocation.                                                                                                                                                                         |

> **No `stock` column.** `av-listing` uses `stockType: oneItem` (each listing is a unique single
> item). Stock is always set to 1 automatically.

### Image Columns

The current template numbers the four labeled slots `imagen_1`–`imagen_4`. The legacy
`image_front`/`image_back`/`image_horizontal`/`image_details` headers are also accepted.

| Column                          | Slot       | Description                                       |
| ------------------------------- | ---------- | ------------------------------------------------- |
| `imagen_1` (`image_front`)      | Front      | Filename of the front image. Optional.            |
| `imagen_2` (`image_back`)       | Back       | Filename of the back image. Optional.             |
| `imagen_3` (`image_horizontal`) | Horizontal | Filename of the horizontal/wide image. Optional.  |
| `imagen_4` (`image_details`)    | Details    | Filename of the details/close-up image. Optional. |

**All image columns are optional.** Whichever ones a row fills must exactly match the basenames of
image files inside the ZIP (case-sensitive, path is ignored) — a filename that is not in the ZIP is
still a validation error, so typos are caught rather than silently replaced. Filled slots map to the
`publicData.imageSlots` system used by the listing detail page.

### Placeholder image

A row whose four image columns are **all** blank — or **every** row of a bare-CSV upload — is
imported with the placeholder asset bundled at
`server/api/bulk-import/assets/bulk-import-placeholder.jpg` as its single image. Those listings:

- get **no** `publicData.imageSlots` (the placeholder is not a front/back/horizontal photo, and must
  not be captioned as one), and
- are stamped `publicData.avPlaceholderImage: true` and `publicData.avPlaceholderImageId` (the
  uploaded placeholder's image UUID).

#### The `avPlaceholderImage` flag

The flag is **code-managed only** — deliberately not a Console listing field, so nobody edits it by
hand and it never renders in the seller's wizard or on the listing page. It is queryable because its
search schema is set through the CLI, once per marketplace (Test and Live separately):

```sh
flex-cli search set --key avPlaceholderImage --scope public --type boolean -m <marketplace-id>
flex-cli search                                                            -m <marketplace-id>  # verify
```

Then `pub_avPlaceholderImage=true` works in `/s?…` URLs and in `sdk.listings.query`.

Its lifecycle:

| When                                        | What happens                                                     |
| ------------------------------------------- | ---------------------------------------------------------------- |
| Bulk import, row with no images             | `avPlaceholderImage: true` + `avPlaceholderImageId: <image uuid>` |
| Listing update whose images still include that id | Left as-is — the placeholder is still on the listing        |
| Listing update whose images no longer include it  | `avPlaceholderImage: false`, `avPlaceholderImageId: null`   |
| Listing update carrying no images (pricing, delivery, …) | Left as-is                                          |

The clearing lives in `src/util/avPlaceholderListing.js` (`clearPlaceholderFlagMaybe`), called from
`EditListingPage.duck.js`'s `updateListingThunk` so every wizard panel is covered by one seam. A
listing flagged before the id was recorded clears on any photo edit, since there is nothing to
compare against.

To change the artwork, replace the file keeping the basename `bulk-import-placeholder`; `.jpg`,
`.jpeg`, `.png` and `.webp` are all accepted. The loader (`placeholderImage.js`) reads it once per
process and checks its magic bytes against its extension — the Integration SDK infers the upload's
MIME type from the filename, so a PNG named `.jpg` would break every upload. A missing or mismatched
asset fails only the rows that need it (`placeholder-missing` / `placeholder-invalid`), never the
whole job.

### Extended Data Columns (`pub_*`)

A column prefixed with `pub_` (or the legacy `pd_`) is stored in listing `publicData`. The prefix
is stripped to form the key (e.g. `pub_brand` → `brand`). Only listing-field keys are accepted —
see [Allowed publicData keys](#allowed-publicdata-keys) below:

| CSV Column           | publicData Key   | Required | Example Value           | Notes                                                                                                                                          |
| -------------------- | ---------------- | -------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `pub_categoryLevel1` | `categoryLevel1` | Yes      | `ropa`                  | Console category id (or name). **Enforced**: see [Value validation](#value-validation)                                                        |
| `pub_categoryLevel2` | `categoryLevel2` | Yes\*    | `ropa-vestidos`         | Subcategory of level 1. \*Required while the chosen category has subcategories (enforced)                                                      |
| `pub_categoryLevel3` | `categoryLevel3` | Yes\*    | `ropa-vestidos-midi`    | Subcategory of level 2. \*Required while the chosen category has subcategories (enforced)                                                      |
| `pub_color`          | `color`          | Yes      | `azul` or `azul\|negro` | **Multi-enum.** One or more option keys, pipe-separated. Always stored as an array.                                                            |
| `pub_all_sizes`      | `all_sizes`      | Yes      | `s\|m\|l`               | **Multi-enum.** Valid keys: `xs`, `s`, `m`, `l`, `xl`, `mx_32`, `jeans_32`, `mx_shoes_24x`, `curvy_2x`, etc.                                    |
| `pub_brand`          | `brand`          | Yes      | `levi-s`                | Option **slug** — not the display name (use `levi-s`, not `Levi's`)                                                                            |
| `pub_genero`         | `genero`         | Yes      | `mujer`                 | Options: `hombre`, `mujer`, `unisex`                                                                                                           |
| `pub_estado`         | `estado`         | Yes      | `como-nuevo`            | Options: `nuevo-sin-etiqueta`, `nuevo-con-etiqueta`, `como-nuevo`, `buen-estado`, `usado`                                                      |
| `pub_estilo`         | `estilo`         | Yes      | `vintage`               | **Multi-enum.** Options: `vintage`, `urbano_streetwear`, `fiesta_noche`, `formal`, `casual`, `boho`, `retro`, `oficina`, `vacaciones`, `seda`  |
| `pub_temporada`      | `temporada`      | No       | `invierno`              | Options: `primavera`, `verano`, `otono`, `invierno`, `todo-el-ano` (a Console enum field in Test and Live)                                     |
| `pub_originalPrice`  | `originalPrice`  | No       | `650.00`                | Strike-through "was" price in major currency units. Must be > `price` (enforced). Empty or absent: not set. Stored as `{ amount, currency }`.   |

**Multi-enum fields** (`color`, `all_sizes`, `estilo`): pipe-separated values become arrays — e.g.
`azul|negro` → `["azul", "negro"]`. A single value (e.g. `azul`) is also stored as an array
`["azul"]`. The Sharetribe API requires arrays for multi-enum fields.

**Option keys vs labels**: listings store the option **key** (`azul`, `levi-s`, `todo-el-ano`),
which is what search filters and category pages match on. A CSV may use the key or the display label
(`Azul`, `LEVI'S`, `Todo el año`); the importer stores the key. Any other value fails the upload.

The publicData keys must match the field keys configured in Sharetribe Console → Build → Listing
fields.

### Value validation

`validateRows` checks every value, not just the column names, against the same options the listing
wizard offers (`server/api/bulk-import/listingFieldOptions.js`). Before 2026-10-16 it stored values
verbatim and did not require a category. Live listings imported that way kept labels (`Negro`,
`Ropa / M`, `Todo el año`) and had no category, so no filter, category page or category slider
matched them.

- **Enum and multi-enum fields.** Each value must be an option key or its label. Matching ignores
  case, accents and repeated spaces. A value written as `Grupo / Opción` (the Google Sheets size
  dropdown writes `Ropa / M`) is retried with its last segment when the whole value matches
  nothing. Legacy clothing labels such as `Ropa MX / 28`, `Ropa MX / 35`, and `Ropa MX / 44` resolve
  directly to `mx_28`, `mx_35`, and `mx_44`; the `Ropa MX` group disambiguates them from shoe sizes.
  Legacy `Ropa US / 14`–`Ropa US / 20` labels resolve to their respective `us_*` keys. Multi-enum
  values are
  pipe-separated and de-duplicated. A single-value (`enum`) field with several values is an error.
  Ring labels from the Google Sheets dropdown, such as `Anillos / 4 / 14.8mm` and
  `Anillos / 10 / 19.8mm`, resolve to `rings_4` and `rings_10`.
  Shoe labels such as `Zapatos / 5 US / 2 MX` and `Zapatos / 9.5 US / 6.5 MX` resolve to
  `mx_shoes_22x` and `mx_shoes_26.5x`.
  Jeans labels such as `Jeans / 22` and `Jeans / 32` resolve to `jeans_22` and `jeans_32`.
  The dropdown's `Home / Talla única` (or bare `Talla única`) resolves to `unitalla`, whose label is
  `Unitalla`, through `OPTION_ALIASES` in `listingFieldOptions.js`; an alias only resolves on a
  field that has its target key.
  A label shared by two options is an error that asks for the key. Current case: `Rat & Boa` is
  both the code option `rat-boa` and the Console option `rat_boa`.
- **Where the options come from.** This mirrors the client's merge in `configHelpers.js`.
  - The code-defined fields in `src/config/configListingAV.js` (`color`, `all_sizes`, `brand`)
    replace a Console field with the same key. That file is CommonJS so the server can `require`
    it, like `configAVShipping.js`.
  - `brand` also takes the Console options, as in `configAV.mergeHostedBrandOptions`.
  - Every other public enum/multi-enum Console field (`genero`, `estado`, `estilo`, `temporada`)
    uses its Console options.
  - A field with no options (text, numbers) is stored as typed.
- **Unknown brand.** A brand that is neither a code option nor a Console option is an error, not
  `other`. Add the brand in Console → Listing fields → `brand` first, then import.
- **Categories.** The three category columns must form a path in Console's
  `/listings/listing-categories.json`. Every row needs a top-level category, plus each deeper level
  until the chosen category has no subcategories, as the wizard requires. A level below a category
  with no subcategories must be empty. Each level accepts the id or the name, and the ids are
  stored. A marketplace without categories requires none.
- **Errors** name the operator's column header and list up to ten valid values, e.g. _Fila 1:
  "Marca": "YIKNAL" no es una opción válida. Valores válidos: other, … (627 en total)._ and _Fila 1:
  Falta la categoría ("pub_categoryLevel1"). Valores válidos: ropa, bolsas, …_

### Allowed publicData keys

Any signed-in user can import, so a CSV column must never be able to set the keys that decide how a
listing transacts. `server/api/bulk-import/publicDataKeys.js` holds the policy, and `validateRows`
enforces it once per column (a column that is empty in every row is ignored):

- **System keys are always rejected** (`SYSTEM_PUBLIC_DATA_KEYS`): `listingType`,
  `transactionProcessAlias`, `unitType`, `location`, `pickupEnabled`, `shippingEnabled`,
  `shippingPriceInSubunits*`, `cardStyle` (upstream's built-in keys from `configHelpers.js`, pinned
  by `publicDataKeys.test.js`), plus the AV-owned `imageSlots`, `avPackageSize`,
  `avPackageSizeLocked`, `avPlaceholderImage` and `avPlaceholderImageId`. The error is _La columna
  "…" la asigna el sistema y no se puede importar._
- **Ignored keys are dropped silently** (`IGNORED_PUBLIC_DATA_KEYS`): currently only `tags`. It
  drives the curated carousels (`hot-list`, `ofertas`) and any signed-in user can import, so a
  `pub_tags`/`pd_tags` column is discarded without an error — even if Console makes `tags` a public
  field. Older sheets that still carry the column keep importing. Tag listings in Console instead.
- **Everything else must be allowed**: the template columns in the table above
  (`TEMPLATE_PUBLIC_DATA_KEYS`, always allowed), or a **public-scope** listing field from Console's
  `/listings/listing-fields.json`. An unknown column fails with _La columna "…" no corresponde a
  ningún campo de anuncio configurado._

`listingImportConfig.resolveListingImportConfig` reads the listing-fields and listing-categories
assets once per upload, in one `assetsByAlias` call, alongside the minimum price. It builds the
allowed keys, the option sets and the category tree. An asset that does not exist counts as empty.
**A failed fetch refuses the upload with `503`** (_No se pudo leer la configuración de anuncios del
marketplace…_). Without the assets no value or category can be checked, and an unchecked import is
how the label-valued Live listings got in. Until 2026-10-16 a failed fetch fell back to the template
columns and the import went ahead.

As defence in depth, `importWorker.js` strips system and ignored keys from `row.publicData` and writes the
system-owned values (`listingType`, `transactionProcessAlias`, `unitType`, `shippingEnabled`,
`pickupEnabled`, `avPackageSize`) **after** the CSV values, so a row that skipped validation still
cannot override them. The listing type, process alias and unit type come from
`BULK_IMPORT_LISTING_TYPE` / `BULK_IMPORT_TRANSACTION_ALIAS` / `BULK_IMPORT_UNIT_TYPE`; shipping and
pickup come from the `shipping_enabled` / `pickup_enabled` columns.

### Automatic package size

The importer does not require or trust an `avPackageSize` CSV column. Before creating each listing,
it derives and persists `publicData.avPackageSize` from `pub_categoryLevel1`, `pub_categoryLevel2`,
and `pub_categoryLevel3` using the rules in
[`docs/data/categoria-paquete.csv`](../data/categoria-paquete.csv). Categories without an S/L
exception use the default package size `M`.

### Example CSV

This is the current seller-template format: `pub_*` attribute columns and `imagen_1..4`, with no
author column (listings author to the signed-in user). Admins who need to import for another seller
add a `user_id` column.

```csv
title,description,price,pub_brand,pub_categoryLevel1,pub_categoryLevel2,pub_categoryLevel3,pub_color,pub_all_sizes,pub_genero,pub_estado,pub_estilo,pub_temporada,imagen_1,imagen_2,imagen_3,imagen_4
"Vestido Vintage Años 80","Hermoso vestido vintage",450.00,zara,ropa,ropa-vestidos,ropa-vestidos-midi,rosa|crema,s|m,mujer,como-nuevo,vintage,otono,vestido-1.jpg,vestido-2.jpg,vestido-3.jpg,
"Jeans Levi's Retro","Jeans de los 90s en buen estado","$950.00",levi-s,ropa,ropa-jeans,ropa-jeans-momfit,azul,mx_28,unisex,buen-estado,retro,todo-el-ano,jeans-1.jpg,jeans-2.jpg,jeans-3.jpg,
```

The template link on the import page points to the shared Google Drive file (see above), so the
operator workflow depends on that file's sharing permission and on it being kept in step with the
listing configuration by hand. `/api/bulk-import/template` still generates the same `pub_*` and
`imagen_*` format shown above, is public, and is covered by a round-trip test that parses and
validates its example row.

Nothing links to `public/static/files/PLANTILLA_CARGA_MASIVA.csv` at runtime any more — not the
page, not `docs/operator-guide.md`. It is still _named_ in several places, which is why it should
not simply be deleted on sight: `csvParser.js` calls one of its recognised header dialects after it
(and `csvParser.test.js` pins that), `index.js` cites it as what the `/template` endpoint mirrors,
and the column-alias table [below](#google-sheets--spanish-column-names) uses it as a column
heading. The file is kept on disk so an operator holding an old direct link gets a file rather than
a 404; retiring it means renaming that dialect too, not just removing the file.

The import page's help bar also links a ready-to-upload **example ZIP** at
`public/static/files/ZIP_CARGA_MASIVA.zip` (10 listings + 40 images). Its `user_id` column is left
empty so any non-admin can download it and upload as-is (listings author to themselves). The
new-listing wizard (`/l/new`) shows a blue **"Bulk import"** CTA (desktop only) linking to this
page.

### Google Sheets / Spanish Column Names

The importer also accepts the Spanish column names exported by the Archivo Vintach Google Sheets
operator template. Column normalisation runs automatically — operators can export the sheet as CSV
and upload without any manual renaming.

Two Spanish header dialects are recognised (both map to the canonical keys above via
`COLUMN_ALIASES` in `server/api/bulk-import/csvParser.js`):

| Operator CSV template (`PLANTILLA_CARGA_MASIVA.csv`) | Google Sheets export         | Canonical key       |
| ---------------------------------------------------- | ---------------------------- | ------------------- |
| `Nombre de Producto*`                                | `Título`                     | `title`             |
| `Descripción*`                                       | `Descripción`                | `description`       |
| `Precio Venta (MXN)*`                                | `Precio Venta (mxn)`         | `price`             |
| `Precio Original` or `Precio Original (MXN)`          | `Precio Original (opcional)` | `pd_originalPrice`  |
| `Marca*`                                             | `Marca`                      | `pd_brand`          |
| `Categoría`                                          | `Categoría`                  | `pd_categoryLevel1` |
| `Subcategoría`                                       | `Subcategoría 1`             | `pd_categoryLevel2` |
| `Color`                                              | `Color`                      | `pd_color`          |
| `Talla`                                              | `Talla`                      | `pd_all_sizes`      |
| `Género*`                                            | `Genero`                     | `pd_genero`         |
| `Estado`                                             | `Estado`                     | `pd_estado`         |
| `Estilo`                                             | `Estilo`                     | `pd_estilo`         |
| `Temporada`                                          | _(n/a)_                      | `pd_temporada`      |
| `Nombre imagen 1*`                                   | `Imagen 1: Frontal*`         | `image_front`       |
| `Nombre imagen 2`                                    | `Imagen 2: Posterior*`       | `image_back`        |
| `Nombre imagen 3`                                    | `Imagen 3: Detalle*`         | `image_horizontal`  |
| `Nombre imagen 4`                                    | `Imagen 4: opcional`         | `image_details`     |

The table above is the current mapping. Use it and the downloadable template instead of older
operator spreadsheets, which may contain obsolete access rules or filename restrictions.

---

## API Endpoints

All protected endpoints require a signed-in Sharetribe session (any user). Upload and status
requests also require a short-lived `X-Bulk-Import-Token` issued by `/authorize`; this token is kept
in memory by the page and is not persisted in browser storage.

### `POST /api/bulk-import/authorize`

Issues a 30-minute action token for any signed-in session. Only the latest token for each user is
valid; requesting another immediately invalidates the previous token. Issuance is limited to 10
requests per user per minute. The in-process token cache holds at most 1,000 users. The response
includes an `isAdmin` flag (true when the user's email is in `BULK_IMPORT_OPERATOR_EMAILS`).

**Response** (HTTP 200):

```json
{
  "ok": true,
  "token": "short-lived-token",
  "expiresAt": "2026-05-17T12:00:00.000Z",
  "isAdmin": false
}
```

### `POST /api/bulk-import/start`

Start a new import job.

**Content-Type**: `multipart/form-data`

**Form fields**:

- `zipFile` (file, required) — either a `.zip` archive containing one CSV and all referenced images
  (max 50 MB compressed), or a bare `.csv` (max 5 MB). The field name is `zipFile` for both; it
  predates CSV support and is kept so existing callers keep working.

A bare CSV is imported **as if no images were present**: the image columns are ignored entirely —
even filled-in ones — and every row falls back to the bundled placeholder. Upload a ZIP if you want
the filenames resolved.

**Response** (HTTP 202):

```json
{
  "jobId": "a1b2c3d4-...",
  "total": 3,
  "message": "Import started. Poll /api/bulk-import/status/:jobId for progress."
}
```

**Error responses**:

- `400` — No file uploaded
- `400` — The upload is neither a `.zip` nor a `.csv` (rejected by multer's file filter)
- `400` — ZIP validation failed (corrupt archive, no CSV, multiple CSVs, duplicate image filenames,
  path traversal, too many entries, empty CSV)
- `400` — Bare CSV over 5 MB, or empty
- `400` — CSV validation failed; `details` array lists all per-row and per-column errors (missing
  required columns, empty required fields, invalid price or one below the minimum listing price, image
  filename not found in ZIP, invalid geolocation)
- `400` — A non-admin upload set a `user_id` column (author override is admin-only)
- `400` — Over a per-tier limit (ZIP bytes, image count, or row count exceeds your tier — see
  [Limits](#limits))
- `400` — The upload is over the tier's size (Multer reads it with that cap), or carries extra
  multipart fields/parts
- `401` — Missing signed-in session or invalid/expired action token
- `409` — You already have an import in progress, or another upload of yours is still being read
  (one active job or in-flight upload per user)
- `429` — Over the hourly upload-attempt cap (20/hour standard, 60/hour admin; every attempt that
  reaches admission counts), or over the hourly import cap for your tier (3/hour standard, 20/hour
  admin)
- `503` — Global import capacity is full (max 3 running jobs plus in-flight uploads across all
  users); retry shortly

The `409`, `503`, and both `429` checks run in `uploadAdmission.js` **before Multer reads the
body**, so a refused request is never buffered, extracted, or parsed. The job checks are repeated
after validation as a final guard.

### `GET /api/bulk-import/status/:jobId`

Poll import progress. **Owner-scoped:** jobs created by another user return `404` (not `403`), so a
user can never poll or confirm the existence of someone else's import.

**Response** (HTTP 200):

```json
{
  "id": "a1b2c3d4-...",
  "status": "processing",
  "total": 3,
  "processed": 2,
  "succeeded": 1,
  "existing": 0,
  "failed": 1,
  "errors": [{ "row": 3, "title": "Bad Listing", "error": "API error message" }],
  "results": [
    {
      "row": 2,
      "title": "Vintage Levi's 501",
      "listingId": "uuid-...",
      "status": "published",
      "outcome": "created"
    }
  ]
}
```

`existing` counts rows skipped because an earlier upload already imported them. A result's
`outcome` is `created`, `resumed` (an earlier attempt's listing was finished), `existing` (skipped)
or `reconciled` (a timed-out row whose listing turned up and was finished). An error entry for a
listing that exists but was not finished also carries `listingId` and `listingState`.

**Status values**: `processing`, `completed`, `failed`

Job data expires after **1 hour**.

### `GET /api/bulk-import/template`

Download a sample CSV file. No authentication required.

---

## Limits

Limits are **tiered**. Standard = any signed-in user (imports for themselves); admin = emails in
`BULK_IMPORT_OPERATOR_EMAILS`. The per-tier caps (`limits.js`) are enforced after authentication in
`/start`; the ZIP extractor enforces the absolute archive ceilings regardless of tier.

`/start` runs `requireUserSession → requireActionToken → admitUpload → uploadForTier → handler`.
`admitUpload` (`uploadAdmission.js`, audit A05) decides before any of the body is read: it records
the attempt, refuses a user over either hourly cap, allows one in-flight upload **or** active job per
user, and keeps running jobs plus in-flight uploads at or below 3. An admitted request holds a
reservation that is released exactly once — when its job is created, or when the response finishes
or the connection closes (rejection, parser/config error, client disconnect). `uploadForTier` then
reads the body with the tier's ZIP size as Multer's `fileSize`, one file, and tight
`fields`/`parts`/`fieldSize`/`headerPairs` caps.

| Limit                | Standard | Admin |
| -------------------- | -------- | ----- |
| Max rows per CSV     | 100      | 100   |
| Max bare CSV size    | 5 MB     | 5 MB  |
| Max images in ZIP    | 100      | 400   |
| Max ZIP upload size  | 20 MB    | 50 MB |
| Max imports per hour | 3        | 20    |
| Upload attempts/hour | 20       | 60    |

| Absolute ceiling (all tiers) | Value            |
| ---------------------------- | ---------------- |
| Max ZIP entries              | 401              |
| Multer upload cap            | Tier ZIP size (20 / 50 MB) |
| Total uncompressed size      | 100 MB           |
| Active jobs or uploads/user  | 1 (else 409)     |
| Global jobs + uploads        | 3 (else 503)     |
| Action-token issuance        | 10/user/minute   |
| Action-token TTL             | 30 minutes       |
| Active action-token cache    | 1/user; 1,000 users/process |
| Rate between rows            | 500 ms           |
| Job data TTL                 | 1 hour           |

The hourly counters (`rateLimiter.js`) are per-user and in-memory (reset on server restart). The
import cap is only consumed when an import actually starts — failed validations do not count against
it — while the separate attempt cap counts every upload that reaches admission, valid or not.

Jobs are **owner-scoped**: each job records the `ownerId` of the user who created it. A user may
have only one active import at a time (409), the server caps total concurrent imports at 3 (503),
and polling `/status/:jobId` for a job owned by another user returns 404.

> ⚠️ **Single-dyno assumption.** Owner-scoping, the per-user `409`, the global `503` cap, and the
> hourly `429` limit are all enforced in **in-process memory** — correct on one web dyno, but they
> reset on dyno restart and are not shared across dynos if you scale `web` past 1. See
> [the scaling guide](../operations/scaling.md) for the impact and Redis/worker-dyno remedies.

The extractor rejects more than 100 MB total uncompressed data, but process peak memory also depends
on the compressed upload buffer, extraction copies, image upload concurrency, and other server
traffic. Admission bounds that pre-job work to 3 concurrent uploads of at most 50 MB each.
Extraction stays synchronous (`adm-zip`): moving it to a worker thread was evaluated for audit A05
and not adopted, because admission already caps the concurrent work and it would add complexity (or
a dependency) without changing the memory bound. Revisit it if measured event-loop stalls appear.

Each image upload writes its buffer to an exclusively created file inside its own `mkdtemp`
directory (`av-bulk-*` in the OS temp dir) and removes the directory when the upload settles, so
concurrent imports can never read or delete each other's image (audit A04). The file exists only for
the duration of `sdk.images.upload` and is never durable state. Monitor real dyno memory and size vertically from measured peaks; the implementation does
not guarantee that a particular Heroku dyno class is sufficient.

---

## Using with curl

```sh
# Pack CSV + images into a ZIP, then start an import
zip -j listings.zip listings.csv photos/*.jpg

TOKEN=$(curl -s -X POST http://localhost:3500/api/bulk-import/authorize \
  --cookie "st-session=YOUR_SIGNED_IN_SESSION_COOKIE" | jq -r '.token')

curl -X POST http://localhost:3500/api/bulk-import/start \
  -H "X-Bulk-Import-Token: $TOKEN" \
  --cookie "st-session=YOUR_SIGNED_IN_SESSION_COOKIE" \
  -F "zipFile=@listings.zip"

# Poll for status
curl http://localhost:3500/api/bulk-import/status/JOB_ID_HERE \
  -H "X-Bulk-Import-Token: $TOKEN" \
  --cookie "st-session=YOUR_SIGNED_IN_SESSION_COOKIE"

# Download template
curl -O http://localhost:3500/api/bulk-import/template
```

---

## Implementation map

```
server/
  services/
    integrationSdk.js              # Shared Integration SDK singleton (lazy init, cached)
  api/
    bulk-import/
      index.js                     # Express router (endpoints + auth/limit/rate-limit middleware)
      auth.js                      # Session check (any user) + admin flag (BULK_IMPORT_OPERATOR_EMAILS)
      limits.js                    # Tiered limits (standard vs admin)
      rateLimiter.js               # Per-user rolling-hour import + upload-attempt counters
      uploadAdmission.js           # Pre-Multer admission: attempt cap, reservations, concurrency
      imageValidator.js            # Magic-byte image sniffing (shared with zipExtractor)
      placeholderImage.js          # Loads the bundled fallback image for rows with no photos
      assets/                      # bulk-import-placeholder.jpg (replaceable artwork)
      csvParser.js                 # CSV parsing + validation (parseCsv, validateRows)
      importWorker.js              # Async per-row listing creation (processImportJob)
      jobStore.js                  # In-memory job state (Map + 1hr TTL); per-job ownerId, per-user + global concurrency helpers
      zipExtractor.js              # ZIP extraction + validation (extractZip)
      *.test.js                    # Co-located unit tests (auth/limits/rateLimiter/imageValidator/placeholderImage/csvParser/jobStore/importWorker/zipExtractor)

src/
  containers/
    BulkImportPage/
      BulkImportPage.js            # Active simplified CSV flow + progress UI
      BulkImportPage.module.css    # Active responsive styles
      BulkImportPageV2.js          # Preserved, unrouted ZIP/CSV interface
      BulkImportPageV2.module.css  # Preserved V2 styles
      BulkImportPage.test.js       # Co-located UI tests
```

The feature also connects to these shared files:

- `server/index.js` mounts the `/api/bulk-import` router.
- `src/routing/routeConfiguration.js` registers `/admin/bulk-import`.
- `src/translations/en_av.json` and `src/translations/es_av.json` provide the UI strings.
- `src/util/avPlaceholderListing.js` + `src/containers/EditListingPage/EditListingPage.duck.js`
  clear the `avPlaceholderImage` flag once the placeholder image leaves the listing.

---

## How It Works Internally

### Authentication

The importer uses the normal Sharetribe browser session — any signed-in user is allowed, and
listings default to that user as author. The browser never receives the Integration API credentials
or a long-lived import secret. Before upload, the page requests a short-lived action token from
`/api/bulk-import/authorize`; the token is stored only in React state and sent as
`X-Bulk-Import-Token` on `/start` and `/status/:jobId`. Admin users (email in
`BULK_IMPORT_OPERATOR_EMAILS`) may additionally set a `user_id` column to author on behalf of
others.

### ZIP Extraction

When a ZIP is uploaded, `zipExtractor.js` runs synchronously before any CSV parsing or job creation:

1. Validates the archive is a parseable ZIP
2. Enforces entry count limit (≤ 401)
3. Scans entries — skips directories, `__MACOSX/` metadata, and `._` resource fork files
4. Checks each entry for path traversal segments (`..`)
5. Collects exactly one CSV entry; throws if zero or more than one
6. Checks for duplicate image basenames across all directories
7. Extracts CSV as a `Buffer` and images into a `Map<basename, Buffer>`

The resulting `{ csvBuffer, imageMap }` is passed directly to the existing `parseCsv` /
`validateRows` pipeline.

### Image Upload

Images are uploaded to Sharetribe via the Integration SDK's `images.upload()` method. Each image is
sent as a Node.js Buffer (from the in-memory ZIP extraction). The returned UUID is:

1. Added to the listing's `images` array (controls display order)
2. Saved to `publicData.imageSlots` mapping (e.g., `{ front: "uuid", back: "uuid" }`)

The `imageSlots` mapping is used by the listing detail page (`ListingImageGallery`) to show labeled
captions below each photo.

### Listing Creation

Listings are created via the **Integration SDK** (`integrationSdk.listings.create()`), not the
Marketplace SDK. This allows:

- Creating listings on behalf of any user via the `authorId` parameter
- No per-user authentication required
- Server-to-server communication with higher rate limits

Each listing is created with:

- Core fields: `title`, `description`, `price` (converted to subunits)
- `publicData`: listing type, transaction process, unit type, shipping/pickup, image slots,
  location, and all `pub_*`/`pd_*` extended data fields
- `geolocation`: lat/lng if provided
- `metadata.avBulkImport`: the row's import key and a `complete` flag
- Created `pendingApproval`; stock set via `stock.compareAndSet()` (skipped when `stock` is 0)
  before `listings.approve()` publishes it; closed via `listings.close()` if `publish=no`

### Error Handling

- **ZIP validation errors** are returned synchronously before CSV parsing starts (HTTP 400, single
  `error` string)
- **CSV validation errors** are returned synchronously before processing starts (HTTP 400, `details`
  array)
- **Per-row errors** are captured and stored in the job state; processing continues with the next
  row
- A failed row does not affect other rows
- Orphaned images (from partially failed rows) are harmless in Sharetribe
- A row that fails after its listing exists is never left published and malformed — see below

### Row idempotency and recovery

`server/api/bulk-import/rowIdempotency.js`. The per-row timeout (`ROW_TIMEOUT_MS`, 90 s) stops the
worker waiting but cannot cancel the Integration API request, which may still create the listing.
Without idempotency, re-uploading after a timeout duplicated it; and because listings used to be
created published before stock was set, a stock failure left a published listing without stock.

- **Row key.** `assignRowKeys` hashes everything a row writes — author, title, description, price,
  currency, stock, publish flag, shipping/pickup, location, `publicData` (key order ignored) and the
  **bytes** of each image (not the filename) — plus its occurrence number among identical rows in
  the file (`<hash>-0`, `<hash>-1`). Identical rows in one file therefore still create one listing
  each, and the row's position in the file does not matter. The key goes into
  `metadata.avBulkImport` (operator-only metadata, which a seller cannot edit).
- **Lookup.** Before the first row, `findImportedListings` reads each author's listings created in
  the last **24 hours** (`IDEMPOTENCY_WINDOW_MS`; all states, with `currentStock`) and matches keys in
  code. It does not use a `meta_*` filter: without a search schema Sharetribe silently ignores the
  filter instead of failing. The lookup is retried once; if it still fails — or the author has more
  than 2,000 listings in the window — that author's rows fail with `idempotency-check-failed`
  rather than risk duplicates.
- **Skip or resume.** A matched listing marked `complete` is skipped (`existing`). An incomplete one
  is finished: stock only if it has none, approve only if `pendingApproval`, close only for
  `publish=no`, then marked complete. An incomplete listing that is already `closed` is never
  reopened — only a seller can have closed it.
- **Hidden until finished.** The listing is created `pendingApproval` and approved only after stock
  is set. A failure after creation leaves it hidden; the row fails with `row-incomplete` (plus
  `listingId` / `listingState`), and re-uploading the file finishes it. If a `publish=no` row was
  approved but its close failed, the worker closes it again (compensation).
- **Timeouts.** A timed-out attempt is cancelled at its next step (each API call is preceded by a
  checkpoint), so it cannot approve a listing after the job reported the row failed. Every attempt
  is registered in flight (per process) until its request settles; a row whose earlier attempt is
  still running fails with `row-in-flight` instead of racing it into a duplicate. After the last
  row, timed-out rows get a 30 s grace period (`RECONCILE_GRACE_MS`), their author is looked up again,
  and a row whose listing now exists is finished and moved from `errors` to `results` with outcome
  `reconciled`.

Re-uploading the **same** file within 24 hours therefore finishes what is missing and skips what is
done. To deliberately create a second, identical listing, change something in the row (e.g. stock).
The in-flight registry and job store are in memory, so this assumes a single web process — true of
the current Heroku and Render setups; the metadata lookup still prevents duplicates across a
restart once the abandoned request has settled.

Not yet verified against the live Integration API: creating `pendingApproval` listings and setting
their stock before approval (the API reference documents both `create` states and `approve`).

---

## Testing

```sh
# Server tests (zipExtractor, csvParser, jobStore, importWorker, router)
yarn test-server --testPathPatterns=bulk-import

# Client test (BulkImportPage rendering)
yarn test -- --watchAll=false --testPathPatterns=BulkImportPage

# All tests
yarn test-ci
```

---

## Troubleshooting

| Problem                                                                             | Cause                                                                                                                                                         | Fix                                                                                                                                         |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| HTTP 401 on `/authorize`                                                            | No signed-in Sharetribe session                                                                                                                               | Sign in to the marketplace                                                                                                                  |
| HTTP 401 on `/start` or `/status`                                                   | Missing or expired action token                                                                                                                               | Reload the page or start the upload again                                                                                                   |
| HTTP 400 `"user_id" override is not permitted`                                      | A non-admin upload set a `user_id` column                                                                                                                     | Remove the `user_id` column, or import as an admin (email in `BULK_IMPORT_OPERATOR_EMAILS`)                                                 |
| HTTP 400 "ZIP exceeds your N MB limit" / "Too many images" / "Your limit is N rows" | Over a per-tier limit                                                                                                                                         | Split into smaller batches, or import as an admin for the larger caps                                                                       |
| HTTP 429 "Too many imports"                                                         | Over the hourly import cap (3/hr standard, 20/hr admin)                                                                                                       | Wait up to an hour and retry                                                                                                                |
| HTTP 409 "already have an import in progress"                                       | The same user started a second import                                                                                                                         | Wait for the current import to finish before starting another                                                                               |
| HTTP 503 "capacity is full"                                                         | 3 imports already running across all users                                                                                                                    | Retry in a few minutes                                                                                                                      |
| HTTP 400 "Invalid ZIP file"                                                         | Uploaded file is not a valid ZIP                                                                                                                              | Re-create the archive with a standard ZIP tool                                                                                              |
| HTTP 400 "ZIP contains no .csv file"                                                | CSV missing from archive                                                                                                                                      | Ensure exactly one `.csv` is included at any level inside the ZIP                                                                           |
| HTTP 400 "ZIP contains N .csv files"                                                | Multiple CSVs in archive                                                                                                                                      | Remove extra CSV files — only one is allowed                                                                                                |
| HTTP 400 "duplicate image filename"                                                 | Two images share the same basename                                                                                                                            | Rename images so all basenames are unique across all directories                                                                            |
| HTTP 400 "path traversal"                                                           | ZIP entry contains `..` segment                                                                                                                               | Repackage the ZIP using a standard tool; do not manually craft entry names                                                                  |
| HTTP 400 "ZIP contains N entries. Maximum allowed is 401"                           | Too many files in ZIP                                                                                                                                         | Split into smaller batches (max 400 images + 1 CSV per import)                                                                              |
| Image "not found in uploaded files"                                                 | Filename mismatch between CSV and ZIP                                                                                                                         | Ensure CSV `image_*` values exactly match image basenames inside the ZIP (case-sensitive)                                                   |
| Job not found (404)                                                                 | Job expired                                                                                                                                                   | Jobs expire after 1 hour; re-run the import                                                                                                 |
| All rows fail with auth error                                                       | Invalid Integration SDK credentials                                                                                                                           | Check `SHARETRIBE_INTEGRATION_CLIENT_ID` and `SHARETRIBE_INTEGRATION_CLIENT_SECRET`                                                         |
| All rows fail `409 user-not-found` on `authorId`                                    | Integration API points at a **different marketplace** than the signed-in browser user (test↔live or wrong marketplace), so that user UUID doesn't exist there | Make `SHARETRIBE_INTEGRATION_CLIENT_ID/SECRET` and the frontend `REACT_APP_SHARETRIBE_SDK_CLIENT_ID` all belong to the **same** marketplace |
| Server memory issues                                                                | ZIP too large or too many large images                                                                                                                        | Keep ZIP under 50 MB compressed; reduce image file sizes or batch size                                                                      |
