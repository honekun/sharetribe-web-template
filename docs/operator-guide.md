# Archivo Vintach — Operator Guide

This guide covers everything a marketplace operator needs to manage Archivo Vintach: configuring
content through the Sharetribe Console, setting up listing fields, categories and user fields,
editing the site's text, importing listings in bulk, supporting buyers and sellers through checkout
and shipping, and understanding the settings the development team controls. No technical background
is required. Start with [Section 1](#1-start-here) to find the right section for a task.

> **Canonical source.** This Markdown file is the complete operator source used to build shorter or
> translated editions. Rebuild the English shareable HTML with
> `node docs/shareable/build-shareable-guide.js` after every change. The Spanish HTML is a derived
> draft without its own Markdown source, isolated under `docs/shareable/pending/`. Update and
> compare it section by section before distributing the Spanish edition; it does not block a current
> English-only release.

---

## Table of Contents

**Getting started**

1. [Start Here](#1-start-here)

**Catalog and content**

2. [Listing Categories](#2-listing-categories)
3. [Listing Fields](#3-listing-fields) — [Color](#31-color-field) · [Género](#32-género-field) ·
   [Estado](#33-estado-condition-field) · [Estilo](#34-estilo-field) ·
   [Tallas](#35-tallas-sizes-field) · [Marca](#36-marca-brand-field) ·
   [Temporada](#37-temporada-season-field) · [Tags](#38-tags-curation-field)
4. [Landing Page and CMS Sections](#4-landing-page-and-cms-sections) —
   [SEO](#seo-and-social-settings-for-each-page) · [How sections work](#how-sections-work) ·
   [Reordering](#reordering-sections-and-blocks) ·
   [4.1–4.10 section types](#41-hand-picked-listing-carousel-av-selections-)
5. [Display Options](#5-display-options) — [Section tokens](#51-section-display-options) ·
   [Block tokens](#52-block-name-tokens)
6. [Navigation Bar and Footer](#6-navigation-bar-and-footer)
7. [The Hot List and Tag Carousels](#7-the-hot-list-and-tag-carousels)
8. [Bulk Import Tool](#8-bulk-import-tool) — [Overview](#81-overview) ·
   [How to use it](#82-how-to-use-it) · [ZIP](#83-zip-file-structure) ·
   [Columns](#84-csv-column-reference) · [Values](#85-field-values-quick-reference) ·
   [Validation](#86-what-is-validated-before-the-import-starts) ·
   [Troubleshooting](#87-troubleshooting)

**Buyers, sellers and features**

9. [Users, Sellers and Stores](#9-users-sellers-and-stores)
10. [Listing Form and Listing Page](#10-listing-form-and-listing-page)
11. [Checkout, Shipping and Labels](#11-checkout-shipping-and-labels)
12. [Favorites (Wish List)](#12-favorites-wish-list)
13. [Shopping Bag](#13-shopping-bag)
14. [Upload Chooser Page](#14-upload-chooser-page-create-type)
15. [My Purchases, My Sales and My Balance](#15-my-purchases-my-sales-and-my-balance)

**Reference**

16. [Text and Translations](#16-text-and-translations)
17. [Data Fields the App Stores](#17-data-fields-the-app-stores)
18. [Application Settings](#18-application-settings)

**Operations**

19. [Marketplace Operations](#19-marketplace-operations) —
    [Access](#191-access-and-environment-safety) ·
    [Releases](#192-content-and-configuration-releases) · [Users](#193-user-management) ·
    [Listings](#194-listing-moderation) · [Transactions](#195-transaction-and-refund-support) ·
    [Commission](#196-commission-rate-changes) · [Shipping](#197-shipping-and-label-support) ·
    [Notifications](#198-notification-operations) ·
    [Incidents](#199-incident-records-and-escalation)

---

## 1. Start Here

Most changes are made in the **Sharetribe Console** at
[console.sharetribe.com](https://console.sharetribe.com), without a deploy. A few are text keys, and
some are fixed in the application or its server settings and need the development team. This section
tells you which is which and where each task is documented.

### Find it fast

| I want to…                                                         | Where                                                           | Go to                                                                                   |
| ------------------------------------------------------------------ | --------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| Change a home-page carousel, banner or text block                  | Console → Content → Pages → Landing Page                        | [Section 4](#4-landing-page-and-cms-sections)                                           |
| Move a section up or down a page                                   | Console → Content → Pages → drag the section by its left side   | [Reordering](#reordering-sections-and-blocks)                                           |
| Change a section's width, title colour or button colour            | The section's **Section Name** / the block's **Block Name**     | [Section 5](#5-display-options)                                                         |
| Feature listings in the Hot List                                   | Console → Manage → Listings → `tags`                            | [Section 7](#7-the-hot-list-and-tag-carousels)                                          |
| Set a page's search-engine title, description or share image       | Console → Content → Pages → the page → SEO & Social             | [SEO settings](#seo-and-social-settings-for-each-page)                                  |
| Reword any button, label, popup or message                         | Console → Content → Translations                                | [Section 16](#16-text-and-translations)                                                 |
| Edit the emails Sharetribe sends (verification, orders, reminders) | Console → Content → Email texts                                 | [Section 16](#email-texts)                                                              |
| Add a category, or an option to género / estado / estilo           | Console → Build → Listing categories / Listing fields           | [Sections 2](#2-listing-categories) and [3](#3-listing-fields)                          |
| Add a brand                                                        | Console → Build → Listing fields → `brand`                      | [3.6](#36-marca-brand-field)                                                            |
| Add a color or a size                                              | Development team                                                | [3.1](#31-color-field), [3.5](#35-tallas-sizes-field)                                   |
| Edit top-bar links or the footer                                   | Console → Content → Top bar / Footer; dropdowns are a code file | [Section 6](#6-navigation-bar-and-footer)                                               |
| Put a store in the "Diseño Local" menu                             | Console → Manage → Users → Local Design                         | [Dropdown 3](#dropdown-3--diseño-local-automatic)                                       |
| Give a seller a negotiated commission                              | Console → Manage → Users → Comisión (%)                         | [19.6](#196-commission-rate-changes)                                                    |
| Change the welcome popup new sellers see                           | Console → Content → Translations (`AVWelcomePopup.*`)           | [Welcome popup](#welcome-popup-shown-after-first-registration)                          |
| Import many listings from a spreadsheet                            | `/admin/bulk-import`                                            | [Section 8](#8-bulk-import-tool)                                                        |
| Understand why checkout shows "Contactar AV"                       | Seller origin address, package size, eShip                      | [Section 11](#11-checkout-shipping-and-labels), [19.7](#197-shipping-and-label-support) |
| Help with a payment, cancellation or refund                        | Console → Manage → Transactions                                 | [19.5](#195-transaction-and-refund-support)                                             |
| Know what a server setting (environment variable) does             | Heroku (Live) / Render (Test) — development team                | [Section 18](#18-application-settings)                                                  |

### Who changes what

| Kind of setting                                         | Examples                                                                                           | Who changes it   | When it takes effect                                           |
| ------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ---------------- | -------------------------------------------------------------- |
| **Console content and configuration**                   | Pages, sections, top bar, footer, categories, Console listing fields, user fields, commission      | Operator         | Usually the next page load; allow a few minutes                |
| **Translation keys** (Console → Content → Translations) | Every label, button and message; per-section keys such as `AVHero2.<name>.cta1Text`                | Operator         | Usually the next page load                                     |
| **Records in Console**                                  | A listing's tags, a user's Local Design or Comisión (%), transactions                              | Operator         | Saved at once; the Diseño Local menu can take up to 10 minutes |
| **Application code**                                    | `color` and `all_sizes` options, the code brand list, package-size rules, top-bar dropdowns, icons | Development team | After a release                                                |
| **Server settings** (environment variables)             | Payment keys, eShip, email, feature switches, bulk-import admins                                   | Development team | After a restart; `REACT_APP_…` values after a rebuild          |

### Sharetribe Console areas

| Console area                                       | What you manage there                                                                               |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **Content → Pages**                                | Landing page and content pages (sections, blocks, SEO & Social)                                     |
| **Content → Top bar** / **Content → Footer**       | Top-bar custom links and search bar; footer columns, social links and copyright                     |
| **Content → Translations**                         | Every text key used by the site ([Section 16](#16-text-and-translations))                           |
| **Content → Email texts**                          | Text of the emails Sharetribe sends ([Email texts](#email-texts))                                   |
| **Content → Assets**                               | Hosted JSON and other data files used by current integrations                                       |
| **Design → Branding / Layout**                     | Logo, colours and sharing image; search and listing-page layout ([Section 10](#listing-page))       |
| **Build → Listing types / fields / categories**    | The `av-listing` type, listing fields and the category tree ([Sections 2–3](#2-listing-categories)) |
| **Build → Users** (user types, user fields)        | Persona and Tienda types; fields such as Local Design ([Section 9](#9-users-sellers-and-stores))    |
| **Build → Transactions**                           | Seller commission and minimum transaction size ([19.6](#196-commission-rate-changes))               |
| **Build → Payments / Applications / Integrations** | Stripe and API credentials (development team)                                                       |
| **Manage → Listings**                              | View, edit, tag and moderate listings                                                               |
| **Manage → Users**                                 | Find users and their IDs; edit operator-only fields                                                 |
| **Manage → Transactions**                          | Find transactions, review state, and use valid operator transitions                                 |
| **Manage → Reviews**                               | Review feedback and use available moderation actions                                                |

### Test and Live

There are two separate marketplaces. **Test** (`https://archivo-vintach.onrender.com/`) is where
changes are tried; **Live** (`https://www.archivovintach.com`) has the real users, listings and
payments. Each has its own Console environment, users, listings, IDs, fields and translations, so a
change made in Test must be repeated in Live. Always check the Console environment selector before
editing, and follow [19.1](#191-access-and-environment-safety) and
[19.2](#192-content-and-configuration-releases).

---

## 2. Listing Categories

The marketplace uses a three-level category hierarchy. When creating or editing a listing, sellers
choose from these categories.

### Category Tree and IDs

This is the tree as defined in the Test Console on 2026-11-26. The **ID** is what listings store and
what every other tool uses: bulk-import CSVs (`pub_categoryLevel1`–`3`), category cards
([4.2](#42-category-card-carousel-av-selected-cats-)), `cat:` carousels
([4.3](#43-tag-or-category-filtered-carousel-av-tag-listings-)), the top-bar dropdowns
([Section 6](#editing-dropdowns-1-and-2)), search links (`/s?pub_categoryLevel2=ropa-jeans`) and the
automatic package size ([Section 11](#package-sizes)). The names are what people see and can be
edited freely.

A listing must reach the deepest level available: if a category has subcategories, one of them must
be chosen, both in the listing form and in a bulk import.

| Level 1           | Level 2                     | Level 3               | ID to use                                   |
| ----------------- | --------------------------- | --------------------- | ------------------------------------------- |
| **Ropa**          |                             |                       | `ropa`                                      |
|                   | Tops                        |                       | `ropa-tops`                                 |
|                   |                             | Blusas                | `ropa-tops-blusas`                          |
|                   |                             | T-shirts              | `ropa-tops-tshirts`                         |
|                   |                             | Crop-tops             | `ropa-tops-croptops`                        |
|                   |                             | Manga larga           | `ropa-tops-mangalarga`                      |
|                   |                             | Manga corta           | `ropa-tops-mangacorta`                      |
|                   |                             | Strapless             | `ropa-tops-strapless`                       |
|                   |                             | Bodys                 | `ropa-tops-bodys`                           |
|                   | Camisetas                   |                       | `ropa-camisetas`                            |
|                   |                             | Manga corta           | `ropa-camisetas-mangacorta`                 |
|                   |                             | Manga larga           | `ropa-camisetas-mangalarga`                 |
|                   |                             | Sin mangas            | `ropa-camisetas-sinmangas`                  |
|                   |                             | Oversized             | `ropa-camisetas-oversized`                  |
|                   |                             | Gráficas / Estampadas | `ropa-camisetas-graficas`                   |
|                   |                             | Básicas               | `ropa-camisetas-basicas`                    |
|                   | Camisas                     |                       | `ropa-camisas`                              |
|                   |                             | Manga corta           | `ropa-camisas-mangacorta`                   |
|                   |                             | Manga larga           | `ropa-camisas-mangalarga`                   |
|                   |                             | Vaqueras              | `ropa-camisas-vaqueras`                     |
|                   |                             | Formales              | `ropa-camisas-formales`                     |
|                   |                             | Casuales              | `ropa-camisas-casuales`                     |
|                   |                             | Seda                  | `ropa-camisas-seda`                         |
|                   | Chamarras / Abrigos / Sacos |                       | `ropa-sacos-chamarras`                      |
|                   |                             | Chamarras de piel     | `ropa-sacos-chamarras-chamarras-de-piel`    |
|                   |                             | Chamarras de plumas   | `ropa-sacos-chamarras-chamarras-de-plumas`  |
|                   |                             | Sacos                 | `ropa-sacos-chamarras-sacos`                |
|                   |                             | Bomber/Biker jackets  | `ropa-sacos-chamarras-bomber-biker-jackets` |
|                   |                             | Abrigos formales      | `ropa-sacos-chamarras-abrigos-formales`     |
|                   |                             | Trench coats          | `ropa-sacos-chamarras-trench-coats`         |
|                   |                             | Mini jackets          | `ropa-sacos-chamarras-mini-jackets`         |
|                   |                             | Denim jackets         | `ropa-sacos-chamarras-denim-jackets`        |
|                   |                             | Varsity jackets       | `ropa-sacos-chamarras-varsity-jackets`      |
|                   |                             | Impermeable           | `ropa-sacos-chamarras-impermeable`          |
|                   |                             | Rompevientos          | `ropa-sacos-chamarras-rompevientos`         |
|                   |                             | Capa                  | `ropa-sacos-chamarras-capa`                 |
|                   |                             | Chalecos              | `ropa-sacos-chamarras-chalecos`             |
|                   |                             | Chalecos denim        | `ropa-sacos-chamarras-chalecos-denim`       |
|                   |                             | Chamarra              | `chamarra`                                  |
|                   |                             | Suéter                | `sueter`                                    |
|                   | Sudaderas                   |                       | `ropa-sudaderas`                            |
|                   |                             | Hoodies sin cierre    | `ropa-sudaderas-hoodies-sin-cierre`         |
|                   |                             | Hoodies con cierre    | `ropa-sudaderas-hoodies-con-cierre`         |
|                   |                             | Sudaderas deportivas  | `ropa-sudaderas-sudaderas-deportivas`       |
|                   |                             | Sudaderas de montaña  | `ropa-sudaderas-sudaderas-de-montana`       |
|                   |                             | Sudaderas casuales    | `ropa-sudaderas-sudaderas-casuales`         |
|                   | Pantalones                  |                       | `ropa-pantalones`                           |
|                   |                             | Formales              | `ropa-pantalones-formales`                  |
|                   |                             | Casuales              | `ropa-pantalones-casuales`                  |
|                   |                             | Leggings              | `ropa-pantalones-leggings`                  |
|                   |                             | Sweatpants            | `ropa-pantalones-sweatpants`                |
|                   |                             | Vintage               | `ropa-pantalones-vintage`                   |
|                   |                             | Cargo                 | `ropa-pantalones-cargo`                     |
|                   |                             | Leather               | `ropa-pantalones-leather`                   |
|                   | Jeans                       |                       | `ropa-jeans`                                |
|                   |                             | Mom fit               | `ropa-jeans-momfit`                         |
|                   |                             | Boyfriend jeans       | `ropa-jeans-boyfriend`                      |
|                   |                             | Baggy / Oversized     | `ropa-jeans-baggy`                          |
|                   |                             | Rectos                | `ropa-jeans-rectos`                         |
|                   |                             | Wide leg              | `ropa-jeans-wideleg`                        |
|                   |                             | Carpenter / Cargo     | `ropa-jeans-cargo`                          |
|                   |                             | Acampanados / Flare   | `ropa-jeans-acampanados`                    |
|                   |                             | Slim fit              | `ropa-jeans-slimfit`                        |
|                   |                             | Skinny jeans          | `ropa-jeans-skinny`                         |
|                   | Faldas                      |                       | `ropa-faldas`                               |
|                   |                             | Larga                 | `ropa-faldas-larga`                         |
|                   |                             | Midi                  | `ropa-faldas-midi`                          |
|                   |                             | Mini                  | `ropa-faldas-mini`                          |
|                   |                             | Denim                 | `ropa-faldas-denim`                         |
|                   |                             | Seda                  | `ropa-faldas-seda`                          |
|                   |                             | Leather               | `ropa-faldas-leather`                       |
|                   | Vestidos                    |                       | `ropa-vestidos`                             |
|                   |                             | Vestidos formales     | `ropa-vestidos-formales`                    |
|                   |                             | Vestidos casuales     | `ropa-vestidos-casuales`                    |
|                   |                             | Largos                | `ropa-vestidos-largos`                      |
|                   |                             | Midi                  | `ropa-vestidos-midi`                        |
|                   |                             | Mini                  | `ropa-vestidos-mini`                        |
|                   |                             | Manga larga           | `ropa-vestidos-mangalarga`                  |
|                   |                             | Manga corta           | `ropa-vestidos-mangacorta`                  |
|                   |                             | Sin manga             | `ropa-vestidos-sinmanga`                    |
|                   |                             | Novia / Bridal        | `ropa-vestidos-novia`                       |
|                   | Ropa deportiva              |                       | `ropa-deportiva`                            |
|                   |                             | Tops                  | `ropa-deportiva-tops`                       |
|                   |                             | Bikers                | `ropa-deportiva-bikers`                     |
|                   |                             | Shorts                | `ropa-deportiva-shorts`                     |
|                   |                             | Leggings              | `ropa-deportiva-leggings`                   |
|                   |                             | Sportbra              | `ropa-deportiva-sportbra`                   |
|                   |                             | De montaña            | `ropa-deportiva-de-montana`                 |
|                   |                             | Ski                   | `ropa-deportiva-ski`                        |
|                   | Shorts                      |                       | `ropa-shorts`                               |
|                   |                             | Mini                  | `ropa-shorts-mini`                          |
|                   |                             | Baggy/Oversized       | `ropa-shorts-baggy-oversized`               |
|                   |                             | Bermudas              | `ropa-shorts-bermudas`                      |
|                   | Trajes / Sets               |                       | `ropa-trajes`                               |
|                   |                             | Traje                 | `ropa-trajes-traje`                         |
|                   |                             | Falda/Top             | `ropa-trajes-falda-top`                     |
|                   |                             | Pantalón/Top          | `ropa-trajes-pantalon-top`                  |
|                   |                             | Short/Top             | `ropa-trajes-short-top`                     |
|                   | Jumpsuits                   |                       | `ropa-jumpsuits`                            |
|                   |                             | Mini                  | `ropa-jumpsuits-mini`                       |
|                   |                             | Largo                 | `ropa-jumpsuits-largo`                      |
|                   | Lencería / pijama           |                       | `ropa-lenceria`                             |
|                   |                             | Sets                  | `ropa-lenceria-sets`                        |
|                   |                             | Pijamas               | `ropa-lenceria-pijamas`                     |
|                   |                             | Top/Bra               | `ropa-lenceria-top-bra`                     |
|                   | De baño                     |                       | `ropa-de-bano`                              |
|                   |                             | Bikinis               | `ropa-de-bano-bikinis`                      |
|                   |                             | Traje completo        | `ropa-de-bano-traje-completo`               |
|                   |                             | Salidas               | `ropa-de-bano-salidas`                      |
|                   | Maternidad                  |                       | `ropa-maternidad`                           |
| **Bolsas**        |                             |                       | `bolsas`                                    |
|                   | De mano                     |                       | `bolsas-mano`                               |
|                   | Cruzadas                    |                       | `bolsas-cruzadas`                           |
|                   | Clutch                      |                       | `bolsas-clutch`                             |
|                   | Formales                    |                       | `bolsas-formales`                           |
|                   | Mochilas casuales           |                       | `bolsas-mochilas_casuales`                  |
|                   | Mochilas de deporte         |                       | `bolsas-mochilas_deporte`                   |
|                   | Totes                       |                       | `bolsas-totes`                              |
|                   | Riñoneras                   |                       | `bolsas-rinoneras`                          |
|                   | Carteras                    |                       | `bolsas-carteras`                           |
|                   | Monederos                   |                       | `bolsas-monederos`                          |
| **Zapatos**       |                             |                       | `zapatos`                                   |
|                   | Tacones                     |                       | `zapatos-tacones`                           |
|                   | Sandalias                   |                       | `zapatos-sandalias`                         |
|                   | Sandalias con tacón         |                       | `zapatos-sandalias_tacon`                   |
|                   | Zapatillas y Flats          |                       | `zapatos-zapatillas_flats`                  |
|                   | Mocasines                   |                       | `zapatos-mocasines`                         |
|                   | Plataformas                 |                       | `zapatos-plataformas`                       |
|                   | Tenis casuales              |                       | `zapatos-tenis_casuales`                    |
|                   | Tenis deportivos            |                       | `zapatos-tenis_deportivos`                  |
|                   | Botas                       |                       | `zapatos-botas`                             |
|                   | Botas vaqueras              |                       | `zapatos-botas_vaqueras`                    |
|                   | Botas con tacón             |                       | `zapatos-botas_tacon`                       |
|                   | Botas de montaña            |                       | `zapatos-botas_montana`                     |
|                   | Botín                       |                       | `zapatos-botin`                             |
|                   | Botín con tacón             |                       | `zapatos-botin_tacon`                       |
| **Accesorios**    |                             |                       | `accesorios`                                |
|                   | Gorras / Gorros             |                       | `accesorios-gorras_gorros`                  |
|                   | Sombreros                   |                       | `accesorios-sombreros`                      |
|                   | Lentes                      |                       | `accesorios-lentes`                         |
|                   | Cinturones                  |                       | `accesorios-cinturones`                     |
|                   | Bufandas / Pañuelos         |                       | `accesorios-bufandas_panuelos`              |
|                   | Joyerías                    |                       | `accesorios-joyerias`                       |
|                   |                             | Collares              | `accesorios-joyerias-collares`              |
|                   |                             | Aretes                | `accesorios-joyerias-aretes`                |
|                   |                             | Anillos               | `accesorios-joyerias-anillos`               |
|                   |                             | Pulseras              | `accesorios-joyerias-pulseras`              |
|                   |                             | Relojes               | `accesorios-joyerias-relojes`               |
|                   | Guantes                     |                       | `accesorios-guantes`                        |
|                   | Otros                       |                       | `accesorios-otros`                          |
| **Home Antiques** |                             |                       | `home-antiques`                             |
|                   | Antiguedades                |                       | `home-antiques-antiguedades`                |

### Adding or Editing Categories

Go to **Console → Build → Listing categories**. You can add, rename, or reorder categories. Changes
take effect immediately for new listings. Existing listings already assigned to a category keep
their current assignment.

> **Important:** Category IDs (the short internal codes like `ropa-tops`, `zapatos-botas`) are set
> when a category is created and cannot be changed later. Choose IDs carefully. The display name can
> always be updated.

When you add, move, or delete a category, also check what refers to its ID:

- **Category cards and `cat:` carousels** that name a deleted or moved ID lose their link
  ([4.2](#42-category-card-carousel-av-selected-cats-)).
- **Top-bar dropdowns** are a file the development team maintains
  ([Section 6](#editing-dropdowns-1-and-2)); a new level-2 category does not appear there until it
  is added.
- **Package size**: new categories ship as size **M** until the development team adds them to the
  category-to-size rules ([Section 11](#package-sizes)).
- **Test and Live** have separate trees. Make the same change in both, with the same IDs.

---

## 3. Listing Fields

Listing fields are the attributes sellers fill in when creating a listing (color, size, brand,
etc.). They drive the listing form, the search filters, and the attribute summary on the listing
page. This section is also the single reference for every field's **option keys** — the values the
bulk importer, search links (`/s?pub_color=azul`) and category cards use.

**Where each field lives.** Archivo Vintach uses two sources. Three fields are defined in the
application code (`src/config/configListingAV.js`); the rest are created in **Console → Build →
Listing fields**.

| Field       | Section                           | Where it lives                   | Who changes it                                 | Required in the listing form |
| ----------- | --------------------------------- | -------------------------------- | ---------------------------------------------- | ---------------------------- |
| `color`     | [3.1](#31-color-field)            | App code                         | Development team only                          | Yes                          |
| `genero`    | [3.2](#32-género-field)           | Console                          | Operator                                       | Yes (Console setting)        |
| `estado`    | [3.3](#33-estado-condition-field) | Console                          | Operator                                       | Yes (Console setting)        |
| `estilo`    | [3.4](#34-estilo-field)           | Console                          | Operator                                       | Yes (Console setting)        |
| `all_sizes` | [3.5](#35-tallas-sizes-field)     | App code                         | Development team only                          | Yes                          |
| `brand`     | [3.6](#36-marca-brand-field)      | App code, plus Console additions | Development team; operators can **add** brands | Yes                          |
| `temporada` | [3.7](#37-temporada-season-field) | Console                          | Operator                                       | No                           |
| `tags`      | [3.8](#38-tags-curation-field)    | Console                          | Operator (curation only)                       | No                           |

When a field with the same key exists in both Console and code, the **code definition wins**: adding
`color` or `all_sizes` in Console has no effect, and for `brand` only the Console field's options
are read ([3.6](#36-marca-brand-field)). Operators can add brands and correct brand labels there.
Changes to color or size options, or removal of a code-defined brand, need the development team. The
tables below for the code fields document what the app expects; you do **not** need to recreate
those fields in Console.

Fields managed in the Console (**Console → Build → Listing fields**) have:

- **Key** — the internal ID. It cannot change once created, and every listing, search link and CSV
  uses it.
- **Schema type** — `enum` (pick one) or `multi-enum` (pick several).
- **Scope** — `public` for product attributes; `metadata` (operator-only editing) for `tags`
  ([3.8](#38-tags-curation-field)). Product filters use `pub_…`; tag carousels use `meta_tags`. A
  field saved under the wrong scope will not be found by its filter or carousel.
- **Options** — each option has a **key** (stored on the listing; never change it once listings use
  it) and a **label** (the text people see; safe to edit at any time).
- **Required / search filter / show on listing page** — set per field in Console.

After creating fields, go to **Console → Build → Listing types**, open the `av-listing` type (the
only listing type), and add the fields there so they appear in the listing form.

The listing form shows the three code fields with custom controls: a color grid (`color`), a grouped
size picker with removable chips (`all_sizes`), and a searchable brand box (`brand`). Their wording
is listed in [Section 10](#10-listing-form-and-listing-page).

---

### 3.1 Color Field

> **Code-only field.** `color` is defined in `src/config/configListingAV.js`. Operators cannot edit
> it in the Console — changes require a development update.

| Property    | Value                                           |
| ----------- | ----------------------------------------------- |
| Key         | `color`                                         |
| Schema type | `multi-enum` (sellers can pick multiple colors) |
| Scope       | `public`                                        |

**Code-defined options:**

| Display Name | Option Key     |
| ------------ | -------------- |
| Rojo         | `rojo`         |
| Rosa         | `rosa`         |
| Amarillo     | `amarillo`     |
| Naranja      | `naranja`      |
| Dorado       | `dorado`       |
| Plateado     | `plateado`     |
| Verde        | `verde`        |
| Azul         | `azul`         |
| Morado       | `morado`       |
| Negro        | `negro`        |
| Gris         | `gris`         |
| Blanco       | `blanco`       |
| Crema        | `crema`        |
| Beige        | `beige`        |
| Café         | `cafe`         |
| Animal Print | `animal-print` |
| Floral       | `floral-print` |
| Multicolor   | `multicolor`   |

> **Important:** The option keys must match exactly as shown above (lowercase, hyphens not spaces).
> Adding a color is a development change: update the code-owned option list and add the matching
> swatch image in the same release.

---

### 3.2 Género Field

| Property    | Value             |
| ----------- | ----------------- |
| Key         | `genero`          |
| Schema type | `enum` (pick one) |
| Scope       | `public`          |

**Options:**

| Display Name | Option Key |
| ------------ | ---------- |
| Mujer        | `mujer`    |
| Hombre       | `hombre`   |
| Unisex       | `unisex`   |

---

### 3.3 Estado (Condition) Field

| Property    | Value             |
| ----------- | ----------------- |
| Key         | `estado`          |
| Schema type | `enum` (pick one) |
| Scope       | `public`          |

**Options (best to most worn).** The labels are the ones currently set in the Test Console; labels
can be reworded at any time, keys cannot:

| Display Name (label)             | Option Key           |
| -------------------------------- | -------------------- |
| Nuevo con etiqueta               | `nuevo-con-etiqueta` |
| Nuevo sin etiqueta               | `nuevo-sin-etiqueta` |
| Usado en perfecto estado         | `como-nuevo`         |
| Usado en buen estado             | `buen-estado`        |
| Usado con varios signos visibles | `usado`              |

---

### 3.4 Estilo Field

| Property    | Value                                           |
| ----------- | ----------------------------------------------- |
| Key         | `estilo`                                        |
| Schema type | `multi-enum` (sellers can pick multiple styles) |
| Scope       | `public`                                        |

**Options:**

| Display Name        | Option Key          |
| ------------------- | ------------------- |
| Vintage             | `vintage`           |
| Urbano / Streetwear | `urbano_streetwear` |
| Fiesta / Noche      | `fiesta_noche`      |
| Formal              | `formal`            |
| Casual              | `casual`            |
| Boho                | `boho`              |
| Retro               | `retro`             |
| Oficina             | `oficina`           |
| Vacaciones          | `vacaciones`        |
| Seda                | `seda`              |

---

### 3.5 Tallas (Sizes) Field

> **Code-only field.** `all_sizes` is defined in `src/config/configListingAV.js`. Operators cannot
> edit it in the Console — changes require a development update.

| Property    | Value                                          |
| ----------- | ---------------------------------------------- |
| Key         | `all_sizes`                                    |
| Schema type | `multi-enum` (sellers can pick multiple sizes) |
| Scope       | `public`                                       |

The grouping (Estándar, MX, US, Jeans, Curvy, Calzado/Shoes, Anillos/Rings) is handled by the app
automatically; the group headings in the size picker are translation keys
(`ListingField.allSizes.group.*`, [Section 10](#listing-field-controls)). The list below documents
the canonical options defined in code.

**Estándar group**

| Display Name | Option Key |
| ------------ | ---------- |
| Unitalla     | `unitalla` |
| XXS          | `xxs`      |
| XS           | `xs`       |
| S            | `s`        |
| M            | `m`        |
| L            | `l`        |
| XL           | `xl`       |

The bulk importer also accepts the Google Sheets name `Home / Talla única` (or `Talla única` on its
own) and stores `unitalla`.

**MX group**

| Display Name | Option Key |
| ------------ | ---------- |
| MX 24        | `mx_24`    |
| MX 25        | `mx_25`    |
| MX 26        | `mx_26`    |
| MX 27        | `mx_27`    |
| MX 28        | `mx_28`    |
| MX 29        | `mx_29`    |
| MX 30        | `mx_30`    |
| MX 31        | `mx_31`    |
| MX 32        | `mx_32`    |
| MX 33        | `mx_33`    |
| MX 34        | `mx_34`    |
| MX 35        | `mx_35`    |
| MX 36        | `mx_36`    |
| MX 37        | `mx_37`    |
| MX 38        | `mx_38`    |
| MX 39        | `mx_39`    |
| MX 40        | `mx_40`    |
| MX 41        | `mx_41`    |
| MX 42        | `mx_42`    |
| MX 43        | `mx_43`    |
| MX 44        | `mx_44`    |

**US group**

| Display Name | Option Key |
| ------------ | ---------- |
| US 00        | `us_00`    |
| US 0         | `us_0`     |
| US 2         | `us_2`     |
| US 4         | `us_4`     |
| US 6         | `us_6`     |
| US 8         | `us_8`     |
| US 10        | `us_10`    |
| US 12        | `us_12`    |
| US 14        | `us_14`    |
| US 16        | `us_16`    |
| US 18        | `us_18`    |
| US 20        | `us_20`    |

**Jeans group**

| Display Name | Option Key |
| ------------ | ---------- |
| Jeans / 22   | `jeans_22` |
| Jeans / 23   | `jeans_23` |
| Jeans / 24   | `jeans_24` |
| Jeans / 25   | `jeans_25` |
| Jeans / 26   | `jeans_26` |
| Jeans / 27   | `jeans_27` |
| Jeans / 28   | `jeans_28` |
| Jeans / 29   | `jeans_29` |
| Jeans / 30   | `jeans_30` |
| Jeans / 31   | `jeans_31` |
| Jeans / 32   | `jeans_32` |
| Jeans / 33   | `jeans_33` |
| Jeans / 34   | `jeans_34` |
| Jeans / 35   | `jeans_35` |
| Jeans / 36   | `jeans_36` |
| Jeans / 38   | `jeans_38` |
| Jeans / 40   | `jeans_40` |

The bulk importer also accepts the grouped Google Sheets values, such as `Jeans / 32`, and stores
the corresponding option key (`jeans_32`).

**Curvy group**

| Display Name | Option Key |
| ------------ | ---------- |
| XL           | `curvy_0x` |
| 1XL          | `curvy_1x` |
| 2XL          | `curvy_2x` |
| 3XL          | `curvy_3x` |
| 4XL          | `curvy_4x` |
| 5XL          | `curvy_5x` |

For bulk imports, use `curvy_0x` for the Curvy **XL** option. A bare `XL` is the standard clothing
size and therefore imports as `xl`.

**Calzado / Shoes group (US / MX, half sizes)**

The bulk importer also accepts grouped Google Sheets values such as `Zapatos / 5 US / 2 MX` and
stores the corresponding option key (`mx_shoes_22x`).

| Display Name     | Option Key       |
| ---------------- | ---------------- |
| 5 US / 2 MX      | `mx_shoes_22x`   |
| 5.5 US / 2.5 MX  | `mx_shoes_22.5x` |
| 6 US / 3 MX      | `mx_shoes_23x`   |
| 6.5 US / 3.5 MX  | `mx_shoes_23.5x` |
| 7 US / 4 MX      | `mx_shoes_24x`   |
| 7.5 US / 4.5 MX  | `mx_shoes_24.5x` |
| 8 US / 5 MX      | `mx_shoes_25x`   |
| 8.5 US / 5.5 MX  | `mx_shoes_25.5x` |
| 9 US / 6 MX      | `mx_shoes_26x`   |
| 9.5 US / 6.5 MX  | `mx_shoes_26.5x` |
| 10 US / 7 MX     | `mx_shoes_27x`   |
| 10.5 US / 7.5 MX | `mx_shoes_27.5x` |
| 11 US / 8 MX     | `mx_shoes_28x`   |
| 11.5 US / 8.5 MX | `mx_shoes_28.5x` |
| 12 US / 9 MX     | `mx_shoes_29x`   |

**Anillos / Rings group**

| Display Name | Option Key |
| ------------ | ---------- |
| 4 / 14.8mm   | `rings_4`  |
| 5 / 15.7mm   | `rings_5`  |
| 6 / 16.5mm   | `rings_6`  |
| 7 / 17.3mm   | `rings_7`  |
| 8 / 18.1mm   | `rings_8`  |
| 9 / 18.9mm   | `rings_9`  |
| 10 / 19.8mm  | `rings_10` |
| 11 / 20.6mm  | `rings_11` |
| 12 / 21.4mm  | `rings_12` |

The bulk importer also accepts the grouped Google Sheets values, such as `Anillos / 4 / 14.8mm`, and
stores the corresponding option key (`rings_4`).

---

### 3.6 Marca (Brand) Field

> **Code field with Console additions.** `brand` is defined in `src/config/configListingAV.js`.
> Operators can **add** brands in the Console without a deploy; everything else about the field
> stays code-owned.

| Property    | Value                               |
| ----------- | ----------------------------------- |
| Key         | `brand`                             |
| Schema type | `enum` (pick one brand per listing) |
| Scope       | `public`                            |

The code list has 624 options (full list in `docs/data/brand.csv`). The app also reads the options
of the Console `brand` listing field and merges them in, so a brand added there appears in the
listing form, the search filter, the brand search box, and on listing pages after the next page
load:

- **Adding a brand:** add an option to the Console `brand` field. Before you do, search the list for
  the brand — adding a second key for a brand that already exists (for example `hm` next to the
  existing `h-m` key for H&M) splits its listings between two filter values.
- **Same key in both places:** the Console label wins, so the Console can also correct a label.
- **Removing a brand:** not possible from the Console. Deleting a Console option only removes brands
  that exist nowhere else; the 624 code options always remain. Ask the development team.
- **Ordering:** the merged list is sorted alphabetically, with `Otra` (`other`) always first.
- **Only the options are read.** Changing the Console field's label, filter or display settings has
  no effect, and only `brand` behaves this way — `color` and `all_sizes` ignore Console entirely.

**Common brand keys.** The complete code list is `docs/data/brand.csv` (label, key). Brands added in
the Console are valid too, using the key entered there. A brand label shared by two options (today
`Rat & Boa`: code key `rat-boa`, Console key `rat_boa`) must be given by key in a bulk-import CSV.

| Brand            | Key            | Brand         | Key             |
| ---------------- | -------------- | ------------- | --------------- |
| Otra (no listed) | `other`        | Gucci         | `gucci`         |
| Zara             | `zara`         | Louis Vuitton | `louis-vuitton` |
| Mango            | `mango`        | Prada         | `prada`         |
| H&M              | `h-m`          | Chanel        | `chanel`        |
| LEVI'S           | `levi-s`       | Dior          | `dior`          |
| Nike             | `nike`         | Valentino     | `valentino`     |
| Adidas           | `adidas`       | Versace       | `versace`       |
| Free People      | `free-people`  | Balenciaga    | `balenciaga`    |
| Reformation      | `reformation`  | Zimmermann    | `zimmermann`    |
| Aritzia          | `aritzia`      | Isabel Marant | `isabel-marant` |
| Stradivarius     | `stradivarius` | Jacquemus     | `jacquemus`     |
| Pull & Bear      | `pull-bear`    | Ganni         | `ganni`         |
| Bershka          | `bershka`      | Vintage       | `vintage`       |

---

### 3.7 Temporada (Season) Field

| Property    | Value             |
| ----------- | ----------------- |
| Key         | `temporada`       |
| Schema type | `enum` (pick one) |
| Scope       | `public`          |
| Required    | No                |

**Options:**

| Display Name | Option Key    |
| ------------ | ------------- |
| Primavera    | `primavera`   |
| Verano       | `verano`      |
| Otoño        | `otono`       |
| Invierno     | `invierno`    |
| Todo el Año  | `todo-el-ano` |

---

### 3.8 Tags (Curation) Field

`tags` is not a product attribute: it marks listings for curated carousels and links, such as the
Hot List ([Section 7](#7-the-hot-list-and-tag-carousels)) and the top bar's highlighted link
([Section 6](#highlighted-link-and-console-links)). Sellers do not set it; operators add tags in
Console, and the bulk importer ignores a `pub_tags` column.

| Property    | Value                                                         |
| ----------- | ------------------------------------------------------------- |
| Key         | `tags`                                                        |
| Schema type | `multi-enum`                                                  |
| Scope       | **Operator-only (metadata)** — required by the app, see below |
| Search      | Included in search, with the search filter shown              |

**Options** currently defined in the Test Console:

| Display Name | Option Key |
| ------------ | ---------- |
| HotList      | `hot-list` |
| Ofertas      | `ofertas`  |

Every tag used by a carousel or link must exist as an option here. The listing page always shows the
field's value, even if Console hides it, and the app keeps it last in the field list.

> **Keep `tags` operator-only (metadata), searchable, with "show filter" on.** The app searches tags
> as `meta_tags=…`, the form Sharetribe uses for operator-only fields, so sellers cannot tag their
> own listings. If the field were changed to the public scope, every tag carousel and tag link would
> show **arbitrary listings**, and tags already saved would no longer be found. The search page also
> needs the field's "show filter" setting on, or it drops the tag from search links. Test and Live
> have used this setup since 2026-10-17.

---

## 4. Landing Page and CMS Sections

The landing page is built in **Console → Content → Pages → Landing Page**. The other content pages
(Cómo funciona, FAQs, Contacto, Acerca, Cómo vender) are managed under **Console → Content → Pages**
and are published at `/p/<page-id>`. Terms and Privacy are managed there too, with dedicated paths
`/terms-of-service` and `/privacy-policy`. Every page is a list of **sections**; each section is one
horizontal band of the page.

**Which AV sections work where:**

| Section (Section ID prefix)                                                                                          | Landing page | Other content pages |
| -------------------------------------------------------------------------------------------------------------------- | ------------ | ------------------- |
| `av-selections-`, `av-selected-cats-`, `av-tag-listings-`, `av-recommendeds`, `av-selected-users-`, `av-insta-grid-` | Yes          | No                  |
| `av-hero2-`, `av-hero3-`, `av-video-`                                                                                | Yes          | Yes                 |
| Standard Console templates (Article, Carousel, Columns, Features, Hero) with any other Section ID                    | Yes          | Yes                 |

Do not use a landing-only Section ID on another content page: the section then renders as the plain
Console template it was created with, without its listings, users or images.

### SEO and Social settings for each page

Complete these settings whenever you create a page or make a substantial change to its purpose. They
control the page title and description that search engines may show and the title, description, and
image that services such as Facebook, LinkedIn, and X may show when someone shares the page.
Well-written, page-specific metadata makes the result clearer and more trustworthy, improves the
chance that the right visitor opens it, and prevents placeholder content such as `Change Me` from
appearing publicly. Metadata is guidance: search and social platforms may still choose a different
excerpt or crop.

**Quick setup:**

1. In the correct Console environment, open **Content → Pages** and select the page.
2. Open the **SEO & Social** tab.
3. Complete every field:
   - **Page title** — write a concise, unique title that states what this page is about. Include the
     marketplace name only when it helps identify the result.
   - **Page description** — summarize the page accurately in one or two natural sentences and give
     the visitor a reason to open it.
   - **Page title for social media** — normally use the page title, or a slightly more engaging but
     still accurate version.
   - **Page description for social media** — normally use the page description; make sure it still
     makes sense when seen without the rest of the page.
   - **Social media image** — upload a relevant image with a **1.91:1 ratio** and at least **1200 ×
     630 px**. Keep important faces, products, logos, and text away from the edges because platforms
     may crop the image.
4. Save the page, use **View page**, and confirm the browser-tab title and the visible page content
   agree. Test the public URL in a social-link preview tool when the page will be promoted.
5. After approval in Test, copy the page changes to Live using the release process in
   [Section 19.2](#192-content-and-configuration-releases), then verify the production URL while
   signed out.

Use the same language as the page and write for people, not just search engines. Avoid duplicate
titles across pages, keyword lists, vague descriptions, unsupported claims, and promotional text
that does not match the visible content. SEO metadata does not replace a clear on-page title: keep
one meaningful page-title (H1) in the page content as well.

Changes can take several days to appear because search engines and social platforms recrawl and
cache pages on their own schedules. These per-page settings apply to content pages. Listing and
other dynamic pages usually build their metadata from the listing or user content and should not be
changed through this workflow.

### How sections work

Console offers only its standard **section templates** (Article, Carousel, Columns, Features, Hero).
Archivo Vintach's own sections are switched on by the **Section ID**: a section whose ID starts with
an AV prefix (for example `av-selections-verano`) is drawn by the AV component, whatever template it
was created with. The template still matters, because it decides which fields Console shows you
(blocks, background image, call to action).

| Field                                                 | What it does                                                                                                                                                                                      |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Template**                                          | The Console section type. For AV sections, pick the one listed in each section's setup below (usually **Columns**, which has blocks).                                                             |
| **Section ID**                                        | Unique per page. An AV prefix activates an AV section; it is also the anchor (`/p/faqs#envios`) and, for some sections, the start of their translation keys.                                      |
| **Section Name**                                      | Internal label, plus optional style tokens such as `- Large` ([Section 5.1](#51-section-display-options)).                                                                                        |
| **Title / Description / Call to action / Appearance** | Shown as in any Console section. Appearance holds the background colour or image.                                                                                                                 |
| **Blocks**                                            | The items inside the section (listings, categories, panels, images, text).                                                                                                                        |
| **Block Name**                                        | Internal label for standard blocks. AV sections read data from it (a listing or user ID, a category ID, a filter), and it also carries block style tokens ([Section 5.2](#52-block-name-tokens)). |
| **Block ID**                                          | Optional. A few special IDs turn a block into a widget ([Block ID shorthands](#block-id-shorthands)), and some block tokens build their translation keys from it.                                 |

**Limits per page.** Listing carousels show at most 24 listings each, and a page loads at most 100
hand-picked listing IDs in total. Up to 8 tag/category carousels (`av-tag-listings-…`) are loaded
per page; any more are left empty. User carousels show at most 24 users.

**Finding IDs.** A listing's or user's ID (UUID) is in its Console URL: open **Manage → Listings**
or **Manage → Users**, open the record, and copy the long ID from the address bar. IDs differ
between Test and Live, so a page copied from Test must have its listing and user blocks updated in
Live.

### Reordering sections and blocks

The page shows its sections in the order Console lists them, top to bottom. To move a section:

1. In the correct Console environment, open **Content → Pages** and select the page.
2. In the list of sections, press and hold the **left side of the section** you want to move (its
   drag handle), drag it up or down to the new position, and release.
3. **Save** the page. Nothing changes on the site until you save.
4. Use **View page** to check the new order. After approval in Test, make the same move in Live
   ([Section 19.2](#192-content-and-configuration-releases)).

Blocks inside a section move the same way: drag the block by its left side to a new position within
the section, then save.

Moving a section does not change its Section ID, Section Name or content, so anchor links (such as
`/p/faqs#envios`) and its translation keys keep working. Order does matter in three places:

- **Card order.** In listing, category and user carousels, the order of the blocks is the order of
  the cards ([4.1](#41-hand-picked-listing-carousel-av-selections-),
  [4.2](#42-category-card-carousel-av-selected-cats-),
  [4.5](#45-user-profile-carousel-av-selected-users-)).
- **Tag or category carousels** ([4.3](#43-tag-or-category-filtered-carousel-av-tag-listings-)) use
  only their **first** block as the filter. Dragging another block to the top changes which listings
  the carousel shows.
- **Per-page limits** count from the top: only the first 8 tag/category carousels load, and
  hand-picked carousels are filled from the top down (after the Recommended grid) until the 100
  listing IDs run out. On a page near those limits, moving a carousel can change which one is left
  empty.

---

### 4.1 Hand-Picked Listing Carousel (`av-selections-`)

Displays a horizontal scrollable carousel of specific listings you choose manually. The landing
page's "Nuevo Drop" and "Favoritos de Archivo" carousels are this section.

**Setup:**

1. Add a section with the **Columns** template.
2. Set **Section ID** to `av-selections` or `av-selections-[any-name]` (e.g.
   `av-selections-verano`). Each unique ID is a separate independent carousel.
3. Add one block per listing (up to 24). In each block, set **Block Name** to the listing's UUID
   ([Finding IDs](#how-sections-work)).
4. Optionally add a Title, Description, and Call to Action to the section header.

**Notes:**

- Only published listings appear. Drafts and closed listings are silently skipped.
- The order of blocks controls the order of listings in the carousel.
- You can have multiple `av-selections-*` sections on the same page.

---

### 4.2 Category Card Carousel (`av-selected-cats-`)

Displays a horizontal carousel of category cards. Each card shows a photo and, when the block has a
title, that title. Clicking a card opens the search page filtered to one category or a group of
categories. No automatic data loading — all content comes from what you enter in the Console.

**Setup:**

1. Add a section with the **Columns** template.
2. Set **Section ID** to `av-selected-cats` or `av-selected-cats-[name]`.
3. Add one block per card:
   - **Block Name** — one category ID from [Section 2](#2-listing-categories) (e.g. `ropa`,
     `ropa-vestidos`, `bolsas`, `zapatos`), or comma-separated category IDs to combine them in a
     single search.
   - **Title** — the text shown on the card. Leave it empty for an image-only card: the app never
     fills in the category name.
   - **Media** — upload the photo shown on the card.

**Notes:**

- Each category ID must exactly match an ID in your Console category tree. Nested categories are
  resolved to their complete paths automatically.
- A group includes listings from **any** of its categories. All IDs in one group must be at the same
  category level (for example, all level 3). Unknown IDs or mixed levels in a group leave the card
  without a link; they never fall back to an all-category search.
- Sorting, price filters, and pagination preserve the category combination. The category sidebar
  still selects one category path; choosing a category there replaces the combination.

**Example: one Leather card for skirts, pants, and jackets**

Keep your section ID as `av-selected-cats-[name]` and add **one block** with this **Block Name**
(paste it as one line):

```text
ropa-faldas-leather,ropa-pantalones-leather,ropa-sacos-chamarras-chamarras-de-piel
```

Set **Title** to `Piel` (or your preferred label) and upload the card's **Media** image. Clicking
this single card opens a search containing leather skirts, leather pants, and leather jackets.

---

### 4.3 Tag or Category Filtered Carousel (`av-tag-listings-`)

Displays a carousel of listings automatically fetched by a filter. The filter is defined in the
first block's Block Name.

**Setup:**

1. Add a section with the **Columns** template.
2. Set **Section ID** to `av-tag-listings-[name]` (e.g. `av-tag-listings-hot`).
3. Add **one block**. Set its **Block Name** using one of these formats:

| Block Name format | What it fetches                             |
| ----------------- | ------------------------------------------- |
| `tag:hot-list`    | Listings tagged `hot-list`                  |
| `cat:ropa`        | Listings whose level-1 category is `ropa`   |
| `hot-list`        | Same as `tag:hot-list` (tag is the default) |

**Notes:**

- Shows up to 24 published listings. At most 8 of these sections are loaded per page.
- `tag:` filters need the `tags` field set up as in [3.8](#38-tags-curation-field), and the tag must
  be one of its options.
- Only the first block's Block Name is used as the filter. Additional blocks are ignored.
- `cat:` filters only `categoryLevel1`. Use a level-1 ID such as `ropa`; nested IDs such as
  `ropa-vestidos` are not resolved as level-2 filters by this section.
- You can have multiple `av-tag-listings-*` sections, each with its own filter.

---

### 4.4 Recommended Listings Grid (`av-recommendeds`)

Displays a multi-column grid of hand-picked listings. Works the same as the carousel but renders as
a grid.

**Setup:**

1. Add a section with the **Columns** template.
2. Set **Section ID** to exactly `av-recommendeds` (this is fixed — only one per page).
3. Add one block per listing (up to 24), setting **Block Name** to the listing's UUID.

---

### 4.5 User Profile Carousel (`av-selected-users-`)

Displays a horizontal carousel of user profile cards (the landing page's "Closets Destacados"). Each
card shows the user's photo, plus the block's title when it has one, and opens their profile. Useful
for featuring sellers or brand partners.

**Setup:**

1. Add a section with the **Columns** template.
2. Set **Section ID** to `av-selected-users` or `av-selected-users-[name]`.
3. Add one block per user (up to 24). Set **Block Name** to the user's UUID
   ([Finding IDs](#how-sections-work)).
4. Optional: pick an image in the block's **Media** to show it on the card instead of the user's
   profile photo (empty uses the profile photo). Fill the block's **Title** to show text on the
   card; leave it empty for an image-only card. The user's own name is never shown on the card.

**Notes:**

- Cards appear in the same order as the blocks. Reorder the blocks to reorder the cards.
- A user who can't be loaded (deleted, banned or a wrong UUID) gets no card; the rest keep their
  order.
- The 24-user limit is shared by every `av-selected-users-*` section on the page. Users past it are
  not shown.
- Use each user only once per section. A repeated UUID shows two identical cards, both with the
  later block's image and title.

---

### 4.6 Instagram-Style Image Grid (`av-insta-grid-`)

Displays a responsive photo grid from images you upload directly in the Console. Best for lookbook
galleries or mood boards. No listing data is loaded. (For a live feed of the Instagram account, use
the `av-insta-feed` block instead — see [Block ID shorthands](#block-id-shorthands).)

**Setup:**

1. Add a section with the **Columns** template.
2. Set **Section ID** to `av-insta-grid` or `av-insta-grid-[name]`.
3. Add one block per image. Upload the image in the block's **Media** field. The grid shows the
   image and an Instagram icon; clicking it opens a larger post view.
4. In that post view, the block's **Text** is the caption, its **Call to action** is an optional
   link/button, and its **Block Name** is visible below them (for example, a date). The section's
   **Title** supplies the username, defaulting to `archivovintach` when empty. Block titles are not
   displayed.

**Column behavior by screen size:**

| Screen width              | Number of columns |
| ------------------------- | ----------------- |
| Very small (under 550 px) | 2                 |
| Small (550–767 px)        | 3                 |
| Medium (768–1023 px)      | 4                 |
| Large (1024 px and up)    | 6                 |

The grid shows at most **two rows**: the first 4, 6, 8 or 12 blocks at the widths above. Put the
most important images first; later blocks are hidden on smaller screens.

---

### 4.7 Hero Banner (Standard Console Hero)

The standard Sharetribe hero is available on the landing page and other PageBuilder pages. Use it
when one background image, one title, one description, and one call-to-action are enough.

**Setup:**

1. Add a section with the **Hero** template.
2. Give the section a unique Section ID that does **not** start with an AV prefix.
3. Upload the background image in the section appearance settings.
4. Fill in the title, description, and optional Call to Action fields.
5. Preview on desktop and mobile before publishing; keep important text away from image edges where
   responsive cropping may hide it.

This is the standard component, so AV-only translation patterns and display tokens documented for
`avHero2` do not apply to it.

---

### 4.8 Hero Banner (Multi-Instance) (`av-hero2-`)

A flexible hero banner: a background image with a title, description, and up to two CTA buttons. It
supports an optional mobile-only background, an optional whole-section link, and per-instance button
styling. You can place several independent `avHero2` instances on the same page — each is keyed by
its Section ID.

**How it renders:**

- One hero panel: background image (full-bleed) with the title, description, and buttons overlaid.
- The **instance name** is the part of the Section ID after `av-hero2-` (e.g. `av-hero2-summer` →
  `summer`). All translation keys below use that name: `AVHero2.summer.cta1Text`, etc.

**Setup (Console → Content → Pages → [page] → Add section):**

1. Add a section with the **Hero** template (the Cómo funciona, Contacto and Acerca pages use it).
2. Set **Section ID** to `av-hero2-[unique-name]` (e.g. `av-hero2-summer`).
3. Set the **desktop background image** in the section's **appearance** settings.
4. Fill in the **Title** and **Description** in the section fields.
5. Add the buttons and any options via the translation keys in the table below (Console → Content →
   Translations).

**Buttons (CTAs):** Each button appears only when its **text** key is set.

- A button uses `AVHero2.<name>.cta1Text` / `cta2Text` for its label and `AVHero2.<name>.cta1Link` /
  `cta2Link` for its destination (default `/s`).
- On **CMS pages** (`/p/...`) you may instead fill the section's built-in **Call to Action** fields;
  the translation keys, when set, take precedence. On the **Landing page**, buttons come **only**
  from the translation keys.

**Translation strings** (Console → Content → Translations; replace `<name>` with the Section ID
suffix):

| Key                                  | Default | Effect                                                                                  |
| ------------------------------------ | ------- | --------------------------------------------------------------------------------------- |
| `AVHero2.<name>.cta1Text`            | empty   | First button label. The button only shows when this is set.                             |
| `AVHero2.<name>.cta1Link`            | `/s`    | First button destination (used when `cta1Text` is set).                                 |
| `AVHero2.<name>.cta1Style`           | empty   | First button style tokens (see below). Empty → Section Name CTA tokens, then `primary`. |
| `AVHero2.<name>.cta2Text`            | empty   | Second button label. The button only shows when this is set.                            |
| `AVHero2.<name>.cta2Link`            | `/s`    | Second button destination.                                                              |
| `AVHero2.<name>.cta2Style`           | empty   | Second button style tokens. Empty → Section Name CTA tokens, then `secondary`.          |
| `AVHero2.<name>.mobileBackgroundUrl` | empty   | Background image shown only on mobile (≤767 px), layered above the desktop background.  |
| `AVHero2.<name>.bgLink`              | empty   | Makes the whole section a link to this URL. Leave unset or set to `#` for no link.      |

**Button styling — two ways:**

1. **Per button (translation):** `cta1Style` / `cta2Style` take space-separated **short** tokens.
   Combine a colour with shape/font tokens, e.g. `blue rounded` or `purple solid`.
   - Colour: `primary`, `secondary`, `blue`, `lightBlue`, `purple`, `pink`, `yellow`
   - Shape / border: `roundedFull`, `rounded`, `square`, `dashed`, `solid`, `noOutline`
   - Font: `headingFont`, `bodyFont`, `accentFont`
2. **Both buttons (Section Name):** If you leave `cta1Style` / `cta2Style` empty, any CTA tokens on
   the **Section Name** style **both** buttons — e.g. Section Name
   `Summer Hero - SectionCtaBtnBlue - Rounded`. See
   [Section display options](#51-section-display-options) for the full token list. When neither is
   set, buttons fall back to the default `primary` / `secondary` styles.

**Section Name display tokens:** Beyond the CTA tokens above, this section honours the standard
Section Name tokens (title colour/alignment, paddings, etc. — see
[Section display options](#51-section-display-options)). The hero-specific one is **`- ShortHero`**,
which reduces the hero's height.

---

### 4.9 Block-Based Hero (`av-hero3-`)

A two-panel hero. Each panel is a full-bleed background image with a text overlay and an optional
button. Best for split layouts such as "Women / Men" or "New In / Sale".

**How it renders:**

- The section uses its **first two blocks** as the two panels. A single block renders one full-width
  panel; any blocks beyond the first two are ignored.
- Panels sit **side by side on desktop** (≥768 px) and **stack vertically on mobile** (<768 px).
- Each panel's title and description are overlaid in white at the **bottom-left** of the image.
  (Per-block text alignment is not operator-configurable.)

**Setup (Console → Content → Pages → [page] → Add section):**

1. Add a section with the **Columns** template (one column), so that it has blocks.
2. Set **Section ID** to `av-hero3-[name]` (e.g. `av-hero3-shop`; the landing page uses
   `av-hero3-landing`).
3. Add up to two blocks. For each block:
   - **Block image (Media):** upload the panel's background image. Required for the panel to show an
     image.
   - **Block title / Block text:** optional overlay text.
   - **Block image link** (optional): set the block image's **Link** to make the **whole panel**
     clickable — an internal path (e.g. `/s?pub_categoryLevel1=ropa`) or an external URL.
   - **Call to action** (optional): add a **button** with its own text and Internal/External link
     address. This link is **independent** of the Block image link.

**Two clickable areas, two destinations:** The Block image link makes the entire panel a link; the
Call to action button has its own separate link. They may point to different places. The button is
layered above the panel link, so both work and there are no invalid nested links.

**Behavior matrix (per panel):**

| Block image link | Call to action | Result                                                                          |
| ---------------- | -------------- | ------------------------------------------------------------------------------- |
| set              | set            | Whole panel links to the image-link address; the button shows with its own link |
| set              | empty          | Whole panel links to the image-link address; no button                          |
| empty            | set            | Panel is not clickable; only the button (with its own link) shows               |
| empty            | empty          | Static panel — image + text, nothing clickable                                  |

**Optional — button styling:** Button appearance is controlled by **name tokens**, not translation
strings. If you set none, buttons use the default `primary` style.

- **Both panels at once** — add CTA tokens to the section's **Section Name** (e.g.
  `- SectionCtaBtnBlue - Rounded`). See [Section display options](#51-section-display-options) for
  the full token list.
- **A single panel** — add tokens to that block's **Block Name** using the `token ::` syntax (each
  token ends with a space + `::`). This overrides the section-level style for just that panel. See
  [Block Name Tokens](#52-block-name-tokens) for the full list.
  - Colour (pick one): `blockCtaBtnBlue`, `blockCtaBtnLightBlue`, `blockCtaBtnPurple`,
    `blockCtaBtnPink`, `blockCtaBtnYellow`, `blockCtaBtnSecondary` (white, black text + border)
  - Shape / style: `roundedFull`, `rounded`, `square`, `dashed`, `solid`, `noOutline`,
    `ctaBtnCenter`
  - Example Block Name: `blockCtaBtnBlue :: rounded ::`

**Translation strings:** None are used by this section. The background image, the panel link, the
button text and link, and the button styling all come from the block (and Section/Block Name
tokens).

---

### 4.10 Video + Text Split (`av-video-`)

A full-width section split in two halves: an autoplay video on the left, and title, description, and
CTA on the right. On mobile the halves stack vertically.

**Setup:**

1. Add a section with the **Columns** template (one column, no blocks needed).
2. Set **Section ID** to `av-video-[name]`.
3. Fill in Title, Description, and Call to Action for the right side.
4. To set the video URL, go to Console → Content → Translations and add the key below. Use the
   suffix after `av-video-`, not the complete Section ID. For example, section ID `av-video-summer`
   uses:

   > `AVVideo.summer.videoUrl` = (direct video file URL, e.g. an MP4 link)

**Notes:**

- The video autoplays muted and loops.
- Browser autoplay policies may prevent autoplay on some devices unless the video is muted.
- Without a video URL there is no video half: the text spans the full width. Use a direct MP4 file
  link, not a YouTube or Instagram page link.

---

## 5. Display Options

Both sections and individual blocks accept name-based style tokens that change their visual
appearance without any code changes. These tokens are set directly in the **Section Name** or
**Block Name** fields in the Sharetribe Console — no developer involvement needed.

- **Section Name tokens** (prefix `- Token`) — apply to the whole section: layout width, title
  colour, padding, button colour, and more. See
  [Section Display Options](#51-section-display-options).
- **Block Name tokens** (suffix `token ::`) — apply to a single block: title style, button colour,
  embedded components, and more. See [Block Name Tokens](#52-block-name-tokens).

Multiple tokens of either kind can be combined freely.

---

### 5.1 Section Display Options

Any section's **Section Name** field can carry extra style tokens that change how that section
looks, with no code changes. Write each token **after** the section's normal name as a space, a
dash, a space, then the token (`- Token`). Combine as many as you like.

**Example:** `My Hero Section - Large - CenterTitleText - NoPaddings`

> Tokens are matched as whole words, so similar tokens never collide — `- Large` does not trigger
> `- LargeDesc`, and `- NoPaddings` is not triggered by any longer token. Capitalization matters
> (`- large` does nothing), and a word that is not in the tables below is simply ignored: for
> example `- Heading2`, which appears in some landing-page Section Names, has no effect.

#### Layout and width

| Token              | Effect                                                                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `- Large`          | Widens the content area (up to 1370 px) so the section spans most of the page instead of the default reading width.                                           |
| `- FullW`          | Full browser width, edge to edge — removes horizontal padding and the rounded corners on images. Best for full-bleed banners and image strips.                |
| `- FullWHeader`    | Lets the header (title + description) stretch the full content width instead of being capped at the default reading width. Pairs well with centered text.     |
| `- ShortHero`      | **Hero banners only** (`avHero2`): cuts the hero height to roughly half the screen.                                                                           |
| `- 2/3 cols`       | **Two-column sections only**: splits the two columns into a one-third / two-thirds ratio instead of an even 50 / 50 split.                                    |
| `- AvFeature`      | **Features sections only:** image and text sit side by side, full-bleed with no padding. This includes full-width behaviour, so you do **not** add `- FullW`. |
| `- ReverseFeature` | **Features sections only:** reverses the alternating image/text placement. Combine with `- AvFeature` for reversed full-bleed rows.                           |

#### Title and text

| Token               | Effect                                                                                                                                                      |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `- BlueTitle`       | Colours the section title (heading levels 1–3) in AV brand blue and adds a little space below the header.                                                   |
| `- WhiteTitle`      | Colours the section title (heading levels 1–3) white — use on dark backgrounds.                                                                             |
| `- CenterTitleText` | Centres the section title horizontally.                                                                                                                     |
| `- CenterDescText`  | Centres the section's description paragraph.                                                                                                                |
| `- LargeDesc`       | Widens the description (up to 968 px on larger screens) so a long intro wraps onto fewer lines.                                                             |
| `- SmallerTitles`   | Shifts every heading down one size level: H1 → 30 px, H2 → 20 px, H3 → 18 px, H4 → 16 px, H5 → 14 px. Use when a section's default headings feel too large. |

#### Spacing

| Token            | Effect                                                                                                                                   |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `- NoPaddings`   | Removes all padding (top, bottom, left and right) around the content.                                                                    |
| `- SmallGapCols` | **Column / grid sections only**: tightens the horizontal gap between columns to 8 px (default 32 px).                                    |
| `- SmallGapRows` | **Column / grid sections only**: tightens the vertical gap between rows to 8 px (default 32 px). Combine with `- SmallGapCols` for both. |
| `- NoGapCols`    | **Column / grid sections only**: removes the horizontal gap between columns entirely (0 px).                                             |
| `- NoGapRows`    | **Column / grid sections only**: removes the vertical gap between rows entirely (0 px). Combine with `- NoGapCols` for a flush grid.     |

#### Call-to-action button colour

Restyles the CTA buttons inside the section (hero buttons, feature buttons, etc.). Pick **one**
colour.

| Token                      | Effect                                        |
| -------------------------- | --------------------------------------------- |
| `- SectionCtaBtnBlue`      | Blue button                                   |
| `- SectionCtaBtnLightBlue` | Light-blue button                             |
| `- SectionCtaBtnPurple`    | Purple button                                 |
| `- SectionCtaBtnPink`      | Pink button                                   |
| `- SectionCtaBtnYellow`    | Yellow button                                 |
| `- SectionCtaBtnSecondary` | White button with black text and black border |

#### Call-to-action button shape and font

Combine these freely with one colour token above (e.g.
`- SectionCtaBtnBlue - RoundedFull - HeadingFont`). Used on their own — with no colour token — they
restyle the section's default button.

| Token            | Effect                                        |
| ---------------- | --------------------------------------------- |
| `- RoundedFull`  | Fully rounded (pill) corners.                 |
| `- Rounded`      | Slightly rounded corners (10 px).             |
| `- Square`       | Nearly straight corners (4 px).               |
| `- Dashed`       | Dashed outline.                               |
| `- Solid`        | Solid outline.                                |
| `- NoOutline`    | Removes the button's outline.                 |
| `- HeadingFont`  | Heading font on the button label.             |
| `- BodyFont`     | Body font on the button label.                |
| `- AccentFont`   | Accent (decorative) font on the button label. |
| `- CtaBtnCenter` | Centres a single button horizontally.         |

---

### 5.2 Block Name Tokens

Block-level styling is controlled by tokens placed inside a block's **Block Name** field in Console.
Each token ends with `::` (a space, then a double colon). Combine as many as you like, in any order,
and put the block's ordinary label after them.

**Example:** `2Buttons :: smallerTitles :: Moda circular`

> **Tokens that need a Block ID.** `2Buttons ::` and `photoSlider ::` read their content from
> translation keys named after the block's **Block ID** (for example Block ID `moda-circular` →
> `TwoButtons.moda-circular.cta1Text`). Give the block a unique Block ID first. A `2Buttons ::`
> block whose text or link keys are missing shows placeholder buttons reading **Hello**, so add all
> four keys (`cta1Text`, `cta1Link`, `cta2Text`, `cta2Link`) before publishing.

#### Layout and structure

| Token                | Effect                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `2Buttons ::`        | Adds a row of two buttons below the block content. Button text, links and styles come from the intl keys `TwoButtons.<blockId>.*` ([Section 16](#pagebuilder-block-key-patterns)).                                                                                                                                                                                                                                                                              |
| `photoSlider ::`     | Adds a photo carousel that auto-advances every 7 seconds, in place of the block's image. Image URLs come from `PhotoSlider.<blockId>.image_1` … `.image_4` ([Section 16](#pagebuilder-block-key-patterns)); blank keys are skipped, and if none is set the block shows its own image instead. A pause button sits in the bottom-right corner, and visitors whose device asks for reduced motion get the slider paused on the first image until they press play. |
| `mediaTitle ::`      | Moves the block's image to sit **between** the title and the rest of the content (title → image → text/button) instead of above the title.                                                                                                                                                                                                                                                                                                                      |
| `imgTop ::`          | When the block media is cropped (e.g. inside an AvFeature row), anchors it to the **top** instead of the default centre (`object-position: top`).                                                                                                                                                                                                                                                                                                               |
| `icon img ::`        | Renders the block's image as a small centred icon (48 px) and tightens the surrounding text — for icon-and-label feature blocks.                                                                                                                                                                                                                                                                                                                                |
| `social links ::`    | Footer blocks only: shows the social-media icons from Console → Content → Footer inside this block instead of in the footer's own icon row ([Footer](#footer)).                                                                                                                                                                                                                                                                                                 |
| `newsletter form ::` | Embeds the newsletter signup form (Brevo list). Disclaimer / success / error text come from the `NewsletterForm.*` keys ([Section 16](#newsletter-form)). Used by the footer's Newsletter block.                                                                                                                                                                                                                                                                |

#### Title style

| Token              | Effect                                                                                                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `smallerTitles ::` | Shifts every heading in the block down one size level (H1 → 30 px, H2 → 20 px, H3 → 18 px, H4 → 16 px, H5 → 14 px). Block-level mirror of section `- SmallerTitles`.                        |
| `blueTitle ::`     | Colours only the block's own title in AV brand blue. Does **not** affect headings inside the body text. Block-level mirror of section `- BlueTitle`.                                        |
| `fullLinks ::`     | Keeps links inside the block's body paragraphs whole — a word or URL is never broken mid-character (`word-break: keep-all`); a too-long link overflows at full size instead of being split. |

#### Block CTA button colour

These set the colour of a single block's call-to-action button. They are mainly used to override the
section-level button colour on one `avHero3` panel ([4.9](#49-block-based-hero-av-hero3-)). Pick
**one** colour.

| Token                     | Effect                                        |
| ------------------------- | --------------------------------------------- |
| `blockCtaBtnBlue ::`      | Blue button                                   |
| `blockCtaBtnLightBlue ::` | Light-blue button                             |
| `blockCtaBtnPurple ::`    | Purple button                                 |
| `blockCtaBtnPink ::`      | Pink button                                   |
| `blockCtaBtnYellow ::`    | Yellow button                                 |
| `blockCtaBtnSecondary ::` | White button with black text and black border |

The same shape and font modifiers available for section buttons also work here with the `::` syntax,
layered on top of the colour: `roundedFull ::`, `rounded ::`, `square ::`, `dashed ::`, `solid ::`,
`noOutline ::`, `headingFont ::`, `bodyFont ::`, `accentFont ::`, `ctaBtnCenter ::`. A modifier on
its own (e.g. `ctaBtnCenter ::`) keeps whatever colour the section already set.

**Example Block Name:** `blockCtaBtnBlue :: rounded ::`

#### Block ID shorthands

These special **Block ID** values activate a specific block component automatically — you do not
need to set the Block Type field.

| Block ID          | Block component rendered                                                                                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `av-insta-feed`   | Live grid of the marketplace's latest Instagram posts (landing page "Instagram Feed"). Needs the Instagram token on the server ([Section 18](#instagram-feed)); on any error the block renders nothing. |
| `av-table-*`      | A table (e.g. `av-table-beneficios` on Cómo vender). Write the table in the block text as a Markdown table: a header row, a `---` separator row, then one row per line, cells separated by `\|`.        |
| `av-contact-form` | Brevo contact form (Contacto page), described below.                                                                                                                                                    |

**Brevo contact form (`av-contact-form`).** In the block's text, paste the **iframe** embed code
from Brevo (Forms → your form → Share → _Embed as an iframe_), or just its URL
(`https://….sibforms.com/serve/…`). Only that URL is used: the form is shown in a sandboxed frame,
and anything else in the text is ignored. Brevo's other embed option — the HTML/JavaScript snippet —
is **not supported** and renders nothing, because it would run Brevo's scripts on the marketplace
itself. The frame has a fixed height per screen size; if you add many fields to the form in Brevo,
ask a developer to raise it (`BlockBrevoForm.module.css`).

---

## 6. Navigation Bar and Footer

The top bar's menu row shows, from left to right: one **highlighted link**, up to three
**dropdowns**, then the **custom links** entered in Console. The search box, the **VENDE** button
and the icons sit on the right. The mobile menu lists the same entries. The dropdown labels are
translation keys (`Topbar.custom.menuOne`, `menuTwo`, and `menuThree`; currently
Ropa/Accesorios/Diseño Local), while the dropdown contents come from two different sources.

| Menu item                 | Where it is configured                                                                    | Section                                                 |
| ------------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| Highlighted link          | Translation keys `Topbar.custom.leftOne` (label) and `Topbar.custom.leftOneHref` (search) | [Highlighted link](#highlighted-link-and-console-links) |
| Dropdowns 1 and 2         | File `public/static/data/top-bar.json` (development team)                                 | [Editing Dropdowns 1 and 2](#editing-dropdowns-1-and-2) |
| Dropdown 3 (Diseño Local) | Automatic, from store accounts with Local Design = Si                                     | [Dropdown 3](#dropdown-3--diseño-local-automatic)       |
| Custom links              | Console → Content → Top bar → custom links (today: "Cómo Funciona")                       | [Highlighted link](#highlighted-link-and-console-links) |
| VENDE, inbox, heart, bag  | Built in                                                                                  | [Top-right icons](#top-right-action-icons-desktop)      |

### Highlighted link and Console links

**Highlighted link.** The first item is a single link to a search. Its label is
`Topbar.custom.leftOne` (currently **Lo Nuevo**) and its target is `Topbar.custom.leftOneHref`, a
search query that starts with `?` — for example `?meta_tags=hot-list` for tagged listings,
`?pub_categoryLevel1=bolsas` for a category, `?pub_brand=levi-s` for a brand, or `?sort=createdAt`
for the newest listings. Edit both in **Console → Content → Translations**.

> Tag links must use `meta_tags`, and the tag must be one of the `tags` options
> ([3.8](#38-tags-curation-field)); the search page silently drops an unknown tag and shows every
> listing. The Test Console still overrides this key with the old `?pub_tags=mas-nuevo`, and
> `mas-nuevo` is not a tag option. Either add `mas-nuevo` as an option, tag the new listings with it
> and set the key to `?meta_tags=mas-nuevo`, or point the link at another search such as
> `?sort=createdAt`.

**Console custom links.** **Console → Content → Top bar** controls the logo link, whether the search
bar is shown, and the **custom links** (for example "Cómo Funciona" → `/p/como-funciona`). Custom
links appear after the dropdowns. On desktop the **VENDE** button is always shown to signed-in users
([top-right icons](#top-right-action-icons-desktop)).

### Editing Dropdowns 1 and 2

The first two dropdowns are managed in `public/static/data/top-bar.json`, not in the Sharetribe
Console top-bar editor. Each entry is a category path resolved against the current hosted category
tree. Ask the development team to edit and deploy this file.

The current configuration is:

- **Dropdown 1 (Ropa):** Ver Todo, Tops, Camisetas, Camisas, Chamarras/Sacos, Pantalones, Jeans,
  Faldas, Vestidos, Ropa Deportiva, Jumpsuits, and Sets.
- **Dropdown 2 (Accesorios):** empty, so it is not rendered.

If the local file loads and a dropdown is empty or omitted, no menu is shown for it. If the entire
file cannot be loaded, the application uses its built-in fallback definitions.

### Dropdown 3 — Diseño Local (Automatic)

This menu is a directory of store profiles, not the list of listing brands. Nobody edits the menu
itself: it is rebuilt automatically from the user accounts, and an operator controls who is in it
from **Console → Manage → Users**. Each entry shows the store's display name and opens its profile
page. Entries are sorted alphabetically.

A store appears only when **both** of these are true:

| Requirement  | Where to see it in Console            | Value it must have             |
| ------------ | ------------------------------------- | ------------------------------ |
| User type    | The user's type on their Console page | **Tienda** (`vendedor-tienda`) |
| Local Design | The **Local Design** user field       | **Si** (stored as `true`)      |

A **Persona** (`vendedor`) account never appears, whatever its Local Design value: the field only
exists for Tienda accounts. **No** (`false`) or an empty value keeps the store out of the menu.

New stores are never added automatically. Local Design is an operator-only field: the signup and
profile forms do not show it, so every new Tienda account starts with no value — out of the menu —
until an operator sets it.

#### Add a store to the menu

1. In Console, check the environment selector: **Live** for the real menu on
   `www.archivovintach.com`, **Test** for the Render site. The two have separate users, so a store
   added in Test does not appear in Live.
2. Open **Manage → Users** and find the store by email (or user ID, more reliable than the name).
3. Confirm the user type is **Tienda**. If it is **Persona**, the account cannot be added; ask the
   development team before changing an existing account's type.
4. Check the **display name**. It is the exact text shown in the menu, so it should be the store's
   public name, not a person's name or a placeholder.
5. Edit the user's fields, set **Local Design** to **Si**, and save.
6. Wait up to five minutes, then reload the site (see the next heading for why).

#### Remove a store from the menu

Set **Local Design** to **No** and save. The store's account, profile, and listings are not
affected; only the menu entry disappears. Closing or banning the account is a moderation decision
([Section 19.3](#193-user-management)), not the way to remove a menu entry.

#### When the change appears

The list is cached twice, each for up to five minutes: once on the server, and once in each
visitor's open browser tab. After saving in Console, wait five minutes and do a full page reload; a
tab that stayed open the whole time can show the old list for up to five minutes more. Display-name
changes follow the same timing.

#### Verify it

1. Open the site signed out, in a private window.
2. Open **Diseño Local** on desktop, or the mobile menu on a phone width.
3. Confirm the store appears under its display name, in alphabetical position, and that clicking it
   opens the right profile.

If it does not appear after ten minutes, recheck the three things above in order: environment, user
type **Tienda**, Local Design **Si**. If all of them are right, report the user ID to the
development team.

> **For the development team.** The list comes from `GET /api/topbar/local-design-users`, which
> reads users through the Integration API. It filters on `pub_userType` when Console has a user
> field schema for `userType` (created automatically), and otherwise reads every user, up to 2,000,
> and filters locally; both give the same result. Local Design is the `localDesign` user field,
> `metadata` scope, enum `true`/`false`, limited to `vendedor-tienda`. The server also accepts `1`,
> and the same value in `publicData`, but operators should only use the Console field.

### Top-Right Action Icons (Desktop)

The top-right area of the desktop top bar shows a row of actions. From left to right:

| Item                              | Appearance                                  | Links to                                                                                     | Shown when                                                                                    |
| --------------------------------- | ------------------------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| **VENDE** (Sell / Create listing) | Blue pill button                            | Upload chooser page (`/create-type`) — see [Section 14](#14-upload-chooser-page-create-type) | Signed in                                                                                     |
| **Inbox**                         | Black envelope icon with a pink count badge | Inbox                                                                                        | Signed in                                                                                     |
| **Favorites**                     | Black heart icon                            | Favorites page (`/favorites`)                                                                | Signed in, except store sellers ([hidden entries](#store-sellers-tienda-hidden-menu-entries)) |
| **Bag**                           | Black bag icon with a blue item-count badge | Bag page (`/bag`)                                                                            | Always (works logged out)                                                                     |

The three icons (envelope, heart, bag) are icon-only — their text is used as a hover tooltip and for
screen readers, not shown on screen. None of this requires configuration. The relevant labels are
`TopbarDesktop.favoritesLink`, `BagLink.label`, and `TopbarDesktop.inbox`. See
[Section 12 — Favorites](#12-favorites-wish-list) and [Section 13 — Shopping Bag](#13-shopping-bag)
for the full features.

The envelope's pink badge counts the sales and orders waiting on the user — the same numbers as the
**Sales** and **Orders** tab badges in the inbox, added together. It shows `1` to `9`, then `9+`,
and is hidden at zero. It counts transactions that need the user's action, not unread chat messages:
Sharetribe has no unread-message count.

### Footer

The footer is edited in **Console → Content → Footer**: slogan, copyright line, number of columns,
social-media links, and the footer blocks (columns of links or text). Two block-name tokens turn a
footer block into something more ([Section 5.2](#52-block-name-tokens)):

| Footer block (Test Console) | Block Name                      | What it shows                                                       |
| --------------------------- | ------------------------------- | ------------------------------------------------------------------- |
| Quick Links, Soporte        | `Quick Links`, `Soporte`        | The block's own text and links                                      |
| Follow Us                   | `social links :: Follow Us`     | The Console social-media icons, inside this column                  |
| Newsletter                  | `newsletter form :: Newsletter` | The newsletter signup form ([newsletter wording](#newsletter-form)) |

The white footer logo is a fixed image shipped with the app. The optional text under the slogan
(address and opening hours today) is the translation key `Footer.belowSlogan`; line breaks in the
value are kept.

---

## 7. The Hot List and Tag Carousels

The Hot List is a curated carousel of featured listings: an `av-tag-listings-…` section
([4.3](#43-tag-or-category-filtered-carousel-av-tag-listings-)) whose block filters on the tag
`hot-list`. Any published listing tagged `hot-list` appears in it automatically. The same mechanism
powers any other tag carousel and the top bar's highlighted link.

> **Before relying on tags**, confirm in **Console → Build → Listing fields** that `tags` is still
> an operator-only (metadata), searchable field with its filter shown, and that every tag you use is
> one of its options ([3.8](#38-tags-curation-field)). Otherwise the tag filter is ignored and
> carousels show arbitrary listings instead of the tagged ones.

### Adding a listing to the Hot List

**Via Sharetribe Console:**

1. Go to Console → Manage → Listings.
2. Open the listing and edit it.
3. In the `tags` field, add `hot-list` (keep any tags already there).
4. Save. The carousel picks it up on the next page load.

**Not via the bulk import tool.** Bulk import no longer sets tags: a `pub_tags` column in the CSV is
ignored (the rest of the file still imports). Tag imported listings in Console afterwards.

### Removing a listing from the Hot List

Remove `hot-list` from the listing's `tags` field. The listing will no longer appear in the Hot List
on the next page load.

### Creating additional curated carousels

You can create tag-based carousels for other selections (up to 8 per page). For example, to create a
"New Arrivals" carousel:

1. Add the option `nueva-llegada` to the `tags` listing field in Console.
2. Tag the relevant listings with `nueva-llegada`.
3. Add a **Columns** section to the landing page with Section ID `av-tag-listings-nuevas`.
4. Add one block with Block Name `tag:nueva-llegada`.

To link to the same selection from anywhere (a button, the highlighted top-bar link), use the search
URL `/s?meta_tags=nueva-llegada`.

---

## 8. Bulk Import Tool

### 8.1 Overview

The bulk import tool lets you create many listings at once from a CSV spreadsheet. It is available
at `/admin/bulk-import` on the marketplace. The page is a three-step flow — open the template, fill
it in, upload it — and accepts either the CSV alone (every listing gets a placeholder photo that can
be replaced afterward) or a ZIP with the CSV and its photos.

**Who can use it.** Any signed-in user who can create listings can use the tool to bulk-create
listings **for their own account** — every listing is created under the person who uploads. There is
no separate operator password or allowlist to join. The new-listing screen (`/l/new`) also shows a
blue **"Bulk import"** button (on desktop) that links straight to the tool.

**Admins** (the small set of emails configured in `BULK_IMPORT_OPERATOR_EMAILS` — see
[Bulk import settings](#bulk-import)) get one extra power: they can add a `user_id` column to the
CSV to create listings **on behalf of other sellers**. For everyone else, listings belong to the
uploader; entering another seller's ID rejects the upload.

**Key facts:**

- Each row in the CSV creates one listing; rows are processed one by one, so if one row fails the
  others still continue.
- The page accepts a bare `.csv` up to 5 MB or a `.zip` up to your tier's size limit, and begins the
  import as soon as the file is selected or dropped — there is no separate start button.
- Listings are created under the uploader's account by default (admins can override per row).
- The tool is **tiered** — admins can import bigger batches than regular sellers:

  | Limit                    | Regular seller | Admin |
  | ------------------------ | -------------- | ----- |
  | Listings per import      | 100            | 100   |
  | Images per ZIP           | 100            | 400   |
  | ZIP file size            | 20 MB          | 50 MB |
  | Imports per hour         | 3              | 20    |
  | Upload attempts per hour | 20             | 60    |

- You can only run **one import at a time** per account — counting an upload that is still being
  sent — and the server runs at most **3 imports at once** across all users. If it's busy you'll be
  asked to try again shortly. These checks happen before the file is uploaded, so a refused attempt
  costs no upload time.
- Every upload attempt counts toward the hourly **upload attempts** limit, including ones that fail
  validation; only imports that actually start count toward **imports per hour**.
- **Uploading the same file again is safe.** Within 24 hours, rows that were already imported are
  skipped (the page shows "already imported (skipped)") and listings left unfinished are completed —
  nothing is duplicated. So when rows fail with a timeout or "created but not finished", just upload
  the same file again. A listing is only made visible once it is fully set up; until then it shows
  as pending in Manage listings. To create a second identical listing on purpose, change something
  in its row (for example the stock).

---

### 8.2 How to Use It

1. **Open the tool** — go to `[your marketplace URL]/admin/bulk-import`, or click the blue **"Bulk
   import"** button on the new-listing screen. Just be signed in — there is no import key or
   password to enter.
2. **Open the template** — click "Abrir plantilla" to open the shared Google Drive template in a new
   tab, and make a copy to fill in. Spanish Google Sheets headers are accepted as compatibility
   aliases; the marketplace-generated CSV with the machine-readable headers (`title`, `description`,
   `price`, `pub_*`, and `imagen_*`) plus one example row is still available at
   `/api/bulk-import/template`.
3. **Fill in the CSV** — one row per listing, replacing the example row. See the
   [CSV Column Reference](#84-csv-column-reference) below. Leave the `user_id` column empty unless
   you are an admin importing for another seller.
4. **Upload and start** — select or drop the completed `.csv`, or a `.zip` holding the CSV and its
   photos (see [8.3 ZIP File Structure](#83-zip-file-structure)). The upload and import begin
   immediately; there is no separate start button.
5. **Monitor progress** — the page shows a live progress bar and reports which listings were created
   successfully and which rows had errors. Keep the page open; progress is tied to your account, so
   you can't check it from a different account.

A bare `.csv` is imported with the placeholder image for every row; a `.zip` imports the photos it
contains. Any other file type is refused before upload. (An older, longer version of this page is
still in the codebase but is not reachable; its wording keys are listed separately in
[Section 16](#bulk-import-page).)

---

### 8.3 ZIP File Structure

Your ZIP must contain exactly one CSV file (at any level inside the archive) and all the images
referenced by that CSV.

**Example:**

```
my-listings.zip
├── listings.csv
├── vestido-frente.jpg
├── vestido-trasera.jpg
└── photos/
    ├── jeans-frente.jpg
    └── jeans-detalle.jpg
```

**ZIP rules:**

- Exactly one CSV file (any filename, any folder level)
- All images referenced in the CSV must be present
- Two images cannot share the same filename, even in different folders
- Images must be genuine `.jpg`, `.png`, or `.webp` files
- Size and count limits depend on your tier (see the table in [8.1](#81-overview)): regular sellers
  up to 100 listings / 100 images / 20 MB; admins up to 100 listings / 400 images / 50 MB

---

### 8.4 CSV Column Reference

> **Template headers.** The downloaded template uses the field names directly: the listing-attribute
> columns carry a **`pub_`** prefix (e.g. `pub_brand`, `pub_color`) and the image columns are
> **`imagen_1`–`imagen_4`**. Keep the headers from the template as-is. The importer is also
> backward-compatible — it still accepts the older `pd_` prefix, the
> `image_front`/`image_back`/`image_horizontal`/`image_details` names, and the Spanish Google Sheets
> headers — so old spreadsheets keep working without changes.

#### Required columns

| Column        | What to enter                                                                                                                                                                                                                                               |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`       | Listing title. Cannot be empty.                                                                                                                                                                                                                             |
| `description` | Listing description. Cannot be empty.                                                                                                                                                                                                                       |
| `price`       | Price in pesos (e.g. `450.00`). Must be a positive number. A `$` sign and thousands separators are fine — `$4,500.00` is read as `4500` and `$99.50` as `99.5`. (If a value contains a comma, your spreadsheet wraps it in quotes automatically on export.) |

#### Optional core columns

| Column             | Default          | What to enter                                                                                                                                                                   |
| ------------------ | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `user_id`          | The current user | The Sharetribe UUID of the seller the listing should belong to. **Only admins may name another seller.** Leave empty for normal use; a non-admin may enter only their own UUID. |
| `currency`         | `MXN`            | Currency code. Leave blank for MXN.                                                                                                                                             |
| `publish`          | `yes`            | `yes` to publish the completed listing; `no` to leave it closed.                                                                                                                |
| `stock`            | `1`              | Units available: a whole number, `0` or more. Leave it empty — the `av-listing` type sells one item per listing, and `0` imports the listing as sold out.                       |
| `shipping_enabled` | `true`           | `true` or `false`                                                                                                                                                               |
| `pickup_enabled`   | `false`          | `true` or `false`                                                                                                                                                               |
| `location_address` | _(empty)_        | Human-readable address (optional).                                                                                                                                              |
| `location_lat`     | _(empty)_        | Latitude number (optional, used for location search).                                                                                                                           |
| `location_lng`     | _(empty)_        | Longitude number (optional).                                                                                                                                                    |

> **About `user_id`.** Regular sellers should leave this column empty (or remove it) — every listing
> is automatically created under your own account. Admins find a seller's UUID in Console → Manage →
> Users. The older column name `author_id` and the Spanish header `ID Vendedor` still work as the
> same thing.

#### Image columns

Each listing has four labeled image slots in order: `imagen_1` = front, `imagen_2` = back,
`imagen_3` = horizontal (wide-angle), `imagen_4` = details. **All four are optional.**

| Column     | Slot       | Required | Description                                   |
| ---------- | ---------- | -------- | --------------------------------------------- |
| `imagen_1` | Front      | No       | Filename of the front-facing image            |
| `imagen_2` | Back       | No       | Filename of the back-facing image             |
| `imagen_3` | Horizontal | No       | Filename of the horizontal / wide-angle image |
| `imagen_4` | Details    | No       | Filename of the close-up details image        |

Filenames are **case-sensitive** and must match exactly the filename inside the ZIP (the folder path
is ignored — only the filename matters). The legacy `image_front`/`image_back`/`image_horizontal`/
`image_details` headers are also accepted.

> **Rows with no photos.** Leave every image column blank and the listing is still created — it is
> published with a standard Archivo Vintach placeholder image, ready for you to replace with real
> photos from **Editar publicación**. This applies only to a row with **all four** columns empty: a
> row that names a file which is not in the ZIP is still an error, so a typo is caught rather than
> quietly turned into a placeholder.

**No photos at all?** You can skip the ZIP entirely and upload just the filled-in `.csv` (up to 5
MB). Every listing in it is created with the placeholder image, exactly as if you had left the image
columns blank. Note that in this mode the image columns are **ignored even when filled in** — there
are no photos to match them against — so upload a ZIP whenever you do have the pictures.

**Finding the listings that still need photos.** Placeholder listings are tagged behind the scenes,
so you can list them at any time by opening:

```
/s?pub_avPlaceholderImage=true
```

The tag clears itself the moment the placeholder image is removed from a listing and real photos
take its place — there is nothing to tick off by hand, and the tag is not editable in Console or in
the listing form. (One-time setup per marketplace, done by a developer:
`flex-cli search set --key avPlaceholderImage --scope public --type boolean -m <marketplace-id>`.
Until that runs, the URL above returns nothing.)

#### Extended data columns (`pub_*` prefix)

These columns set the listing's searchable attributes. Each column name is the field name with a
`pub_` prefix; the prefix is stripped when saving — so `pub_brand` becomes the `brand` attribute on
the listing. (The legacy `pd_` prefix is still accepted.)

"Checked" means a missing value stops the upload. "Fill in" columns are not checked by the importer,
but the listing form requires them: a listing imported without one is missing from that filter, and
the form asks for the value the next time someone saves the listing's details.

| CSV Column           | Required  | Valid values                                                                                             |
| -------------------- | --------- | -------------------------------------------------------------------------------------------------------- |
| `pub_categoryLevel1` | Checked   | A level-1 category ID from [Section 2](#2-listing-categories)                                            |
| `pub_categoryLevel2` | Checked\* | A subcategory of level 1. \*Needed whenever the level-1 category has subcategories                       |
| `pub_categoryLevel3` | Checked\* | A subcategory of level 2. \*Needed whenever the level-2 category has subcategories                       |
| `pub_color`          | Fill in   | One or more [color keys](#31-color-field), pipe-separated (e.g. `azul` or `azul\|negro`)                 |
| `pub_all_sizes`      | Fill in   | One or more [size keys](#35-tallas-sizes-field), pipe-separated (e.g. `s\|m\|l`)                         |
| `pub_brand`          | Fill in   | One [brand key](#36-marca-brand-field) (e.g. `zara`, `gucci`)                                            |
| `pub_genero`         | Fill in   | One [género key](#32-género-field)                                                                       |
| `pub_estado`         | Fill in   | One [estado key](#33-estado-condition-field)                                                             |
| `pub_estilo`         | Fill in   | One or more [estilo keys](#34-estilo-field), pipe-separated                                              |
| `pub_temporada`      | No        | One [temporada key](#37-temporada-season-field)                                                          |
| `pub_originalPrice`  | No        | The original retail price in pesos (e.g. `650.00`). Must be higher than `price`, or the row is rejected. |

> **Multi-value fields** (`pub_color`, `pub_all_sizes`, `pub_estilo`): separate multiple values with
> a pipe character `|`. A single value is also valid. Example: `azul|negro|crema`

> **Original price** (`pub_originalPrice`, `Precio Original`, or `Precio Original (MXN)`): optional.
> Write it like the price (`650.00` or `$1,000.00`). An empty cell, or no such column, imports the
> listing without an original price.

> **Keys or names.** Each value can be the option key (`negro`, `todo-el-ano`, `levi-s`) or the name
> shown in the listing form (`Negro`, `Todo el año`, `LEVI'S`). Capitals and accents don't matter,
> and the listing always saves the key. Anything else rejects the file, including a brand that isn't
> in the brand list: add the brand in Console first ([3.6](#36-marca-brand-field)).

> **Only listing fields are accepted.** A `pub_` column must be one of the columns above or a
> listing field configured in Console (Build → Listing fields). Any other `pub_` column with a value
> rejects the whole file — including columns the system sets itself, such as `pub_listingType`,
> `pub_transactionProcessAlias`, `pub_unitType` or `pub_avPackageSize`. Delete the column (or fix a
> misspelled name) and upload again. An empty extra column is ignored, and so is `pub_tags` —
> curated tags such as `hot-list` are set in Console only.

---

### 8.5 Field Values Quick Reference

Each value can be the option **key** or its **label** (capitals and accents don't matter); the
listing always stores the key. The complete lists are kept in one place:

| CSV column                     | Values                                                                                          |
| ------------------------------ | ----------------------------------------------------------------------------------------------- |
| `pub_categoryLevel1`, `2`, `3` | Category IDs (or names) — [Section 2](#2-listing-categories)                                    |
| `pub_color`                    | [3.1 Color](#31-color-field) — e.g. `negro`, `animal-print`                                     |
| `pub_genero`                   | [3.2 Género](#32-género-field) — `mujer`, `hombre`, `unisex`                                    |
| `pub_estado`                   | [3.3 Estado](#33-estado-condition-field) — e.g. `como-nuevo`                                    |
| `pub_estilo`                   | [3.4 Estilo](#34-estilo-field) — e.g. `vintage`, `urbano_streetwear`                            |
| `pub_all_sizes`                | [3.5 Tallas](#35-tallas-sizes-field) — e.g. `m`, `mx_28`, `jeans_32`, `mx_shoes_24x`, `rings_7` |
| `pub_brand`                    | [3.6 Marca](#36-marca-brand-field) — full list in `docs/data/brand.csv`                         |
| `pub_temporada`                | [3.7 Temporada](#37-temporada-season-field) — e.g. `todo-el-ano`                                |

Size values that need care:

- The importer also accepts the grouped Google Sheets values, such as `Jeans / 32`,
  `Zapatos / 5 US / 2 MX` or `Anillos / 4 / 14.8mm`, and stores the matching key (`jeans_32`,
  `mx_shoes_22x`, `rings_4`).
- `Home / Talla única` (or `Talla única`) is accepted for the one-size option and stored as
  `unitalla`.
- A bare `XL` is the standard clothing size (`xl`). For the Curvy **XL**, use `curvy_0x`.

---

### 8.6 What Is Validated Before the Import Starts

Before a single listing is created, the tool runs a strict **pre-flight check** on your whole ZIP
and CSV. If anything in this check fails, the import is **rejected immediately** — no job is
started, no listings are touched — and you get back a list of **every** problem found, so you can
fix them all in one pass and re-upload.

This is different from the per-row errors you may see **while** an import is running. Once the
pre-flight check passes, rows are created one by one; if an individual row fails at that stage (for
example, a failed Sharetribe API request), it is reported in the errors table and the **other rows
keep going**. Successful rows are not listed individually — when every row imports cleanly, the page
shows a **View your listings** button that opens your listings page (`/listings`) instead. See
[Troubleshooting](#87-troubleshooting) for the error cases.

The pre-flight check runs in two passes.

#### Pass 1 — the ZIP file itself

- The file is a valid, readable `.zip` archive.
- It contains **exactly one** CSV file (any filename, at any folder level).
- The CSV file is not empty.
- **Every image is a genuine image** — the tool reads the actual file contents (magic bytes), so a
  non-image renamed to `.jpg` is rejected. Allowed types: `.jpg`/`.jpeg`, `.png`, `.webp`.
- **No two images share the same filename**, even across different subfolders.
- The archive stays within your tier's limits: total entries, image count, per-image size (10 MB),
  CSV size (5 MB), and total uncompressed size.
- macOS junk that Finder adds when zipping (`__MACOSX/`, `._*` resource forks, and `.DS_Store`
  files) is **ignored automatically** — it never causes an error.

#### Pass 2 — the CSV contents

This is the "missing values" check. It runs in two stages.

**File-level checks (stop the import right away):**

- The CSV has at least one data row.
- It has no more than 100 data rows (the same cap for regular sellers and admins).
- The header row contains the three **required columns**: `title`, `price`, and `description`
  (Spanish template headers such as `Nombre de Producto*` are recognised and mapped automatically).
  If any required column is missing entirely, the check stops here.

**Per-row checks (every row is checked, and all problems are collected together):**

| What is checked                 | Rule the row must satisfy                                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `title`                         | Not empty.                                                                                                                                 |
| `description`                   | Not empty.                                                                                                                                 |
| `price`                         | Reads as a **positive** number. A `$` sign and thousands separators are fine; `0`, negatives, and text are not.                            |
| `price` (minimum)               | At least the marketplace **minimum listing price** (Console; \$20.00 by default), the floor the listing form uses.                         |
| Image columns                   | None are required. A row that leaves all four blank is imported with the placeholder image.                                                |
| Image filenames                 | Every filename referenced in the row **exists in the ZIP**. A typo or wrong extension fails here.                                          |
| `pub_*` keys                    | A `pub_*`/`pd_*` column does not use a reserved name (`__proto__`, `constructor`, `prototype`).                                            |
| Option values                   | Colour, size, brand, `género`, `estado`, `estilo`, `temporada`: each value is an option key or its form name.                              |
| Category                        | A category, then each subcategory level until there are none, forming a path that exists in Console.                                       |
| `location_lat` / `location_lng` | If present, both are valid numbers.                                                                                                        |
| `stock`                         | Empty defaults to `1`; otherwise must be a whole number that is zero or greater.                                                           |
| `user_id`                       | Only an **admin** may name another seller. A non-admin may leave it empty or enter their own UUID; another seller's ID rejects the upload. |

**Option values and categories are checked here** (since 2026-10-16). The Sharetribe API does not
check them: before that date a typo such as `pub_color = blu`, a name instead of a key, or a missing
category imported without an error. Such a listing then matched no filter or category page. Now the
row fails with a message naming the column and listing valid values, e.g.:

```
Fila 3: "pub_color": "blu" no es una opción válida. Valores válidos: rojo, rosa, amarillo, … (18 en total).
Fila 4: Falta la categoría ("pub_categoryLevel1"). Valores válidos: ropa, bolsas, zapatos, accesorios, home-antiques.
Fila 5: Falta "pub_categoryLevel2": "ropa" tiene subcategorías. Valores válidos: ropa-tops, ropa-camisetas, …
```

A label shared by two options is reported as ambiguous (`… coincide con varias opciones …`). Today
that is `Rat & Boa`: use the option key `rat-boa` or `rat_boa` instead
([3.6](#36-marca-brand-field)).

If the marketplace configuration can't be read at upload time, the upload is refused (_No se pudo
leer la configuración de anuncios del marketplace…_). Try again in a few minutes.

#### What you see when it fails

All problems are returned together under the heading **"Falta información para completar en tu
archivo CSV. Completa la información en la plantilla y vuelve a exportar."**, with one line per
issue. Row-specific problems are prefixed **`Fila N:`** (where `N` is the data-row number, starting
at 1). For example, for a CSV using the accepted Spanish alias headers:

```
Falta información para completar en tu archivo CSV. Completa la información en la plantilla y vuelve a exportar.
Fila 2: "Nombre de Producto*" está vacío.
Fila 2: "Precio Venta (MXN)*" debe ser un número positivo, se recibió "abc".
Fila 7: La imagen "vestido-frente.jpg" (Nombre imagen 1*) no se encontró en los archivos subidos.
```

Fix every listed line, then upload the ZIP again.

#### Errors name your own column headers

Every error message quotes the **exact column header you typed in your CSV** — never an internal
name. This matters because the importer accepts several header "dialects" (the current downloaded
template, Spanish/Google Sheets aliases, and internal English names) and maps them all to the same
fields behind the scenes. Whatever heading is in _your_ file is what you'll see in the error, so you
can find and fix the offending column without translating anything.

**Why this helps.** Internally the tool refers to the four image columns as `image_front`,
`image_back`, `image_horizontal`, and `image_details`. If your spreadsheet's first image column is
headed `Nombre imagen 1*`, an older error might have named `image_front` — a name that appears
**nowhere** in your file. Now the error quotes `Nombre imagen 1*`, pointing straight at the column
you need to fix.

**How your header appears, by template.** The same unresolved-image error is phrased using whichever
header your file uses:

| Header dialect in your CSV  | First-image column header | Error you see                                             |
| --------------------------- | ------------------------- | --------------------------------------------------------- |
| Current downloaded template | `imagen_1`                | `Fila N: La imagen "x.jpg" (imagen_1) no se encontró…`    |
| Accepted Spanish alias      | `Nombre imagen 1*`        | `Fila N: La imagen "x.jpg" (Nombre imagen 1*) no se…`     |
| Google Sheets export        | `Imagen 1: Frontal*`      | `Fila N: La imagen "x.jpg" (Imagen 1: Frontal*) no se…`   |
| Internal English names      | `image_front`             | `Fila N: La imagen "x.jpg" (image_front) no se encontró…` |

This applies to **all** the per-row value errors — empty title/description, invalid price, an
unresolved image, an invalid `stock`, an invalid option value or category — not just the image
columns.

**Two edge cases where you'll still see the field's generic name:**

- **A required column is missing entirely.** If your CSV has no title/price/description column at
  all, there is no header to quote, so the error names the field itself
  (`Falta la columna obligatoria: "title".`). Add the missing column and re-export.
- **The `user_id` (admin) override.** The "not permitted" message always says `user_id` — the
  documented admin column name — regardless of the alias you used (`user_id` or `ID Vendedor`).

---

### 8.7 Troubleshooting

| Problem                                                                                                                        | Likely cause                                                                     | What to do                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| "…requiere una sesión iniciada" error                                                                                          | You are signed out                                                               | Sign in to the marketplace and try again                                                                            |
| "Token de acción… inválido o expirado"                                                                                         | The short-lived upload token expired                                             | Reload the page and start the upload again                                                                          |
| `La sustitución de "user_id" no está permitida`                                                                                | A non-admin entered another seller's ID in `user_id`                             | Remove the `user_id` column (your listings are created under you)                                                   |
| "El archivo es demasiado grande…" / "El ZIP supera tu límite…" / "Demasiadas imágenes" / "El CSV tiene … filas. Tu límite es…" | The import is over your tier's limit                                             | Split it into smaller batches, or ask an admin to run the larger import                                             |
| "Demasiadas importaciones" (try again later)                                                                                   | You hit your hourly import limit                                                 | Wait up to an hour and try again (3/hr seller, 20/hr admin)                                                         |
| "Demasiados intentos de importación"                                                                                           | Too many upload attempts in the last hour, including failed ones                 | Fix the file offline, then wait up to an hour (20 attempts/hr seller, 60/hr admin)                                  |
| "Ya tienes una importación en curso"                                                                                           | A previous import of yours is still running                                      | Wait for it to finish before starting another                                                                       |
| "La capacidad de importación está llena"                                                                                       | Three imports are already running across all users                               | Wait a few minutes and retry                                                                                        |
| "El ZIP no contiene ningún archivo .csv"                                                                                       | CSV is missing from the archive                                                  | Make sure you included exactly one CSV file inside the ZIP                                                          |
| "El ZIP contiene N archivos .csv"                                                                                              | Multiple CSVs in the archive                                                     | Remove extra CSV files — only one is allowed                                                                        |
| "…nombre de imagen duplicado…"                                                                                                 | Two images share the same filename in different folders                          | Rename images so all filenames are unique across the entire ZIP                                                     |
| "…no coincide con su extensión de archivo"                                                                                     | A file isn't a real image (e.g. renamed to `.jpg`)                               | Re-export it as a genuine `.jpg`, `.png`, or `.webp`                                                                |
| "…no se encontró en los archivos subidos"                                                                                      | Filename in the CSV doesn't match the image file                                 | Check spelling, case, and file extension — they must match exactly                                                  |
| `Falta la columna obligatoria: "X"`                                                                                            | A required header column (`title`/`price`/`description`) is missing              | Add the missing column header and re-export the CSV                                                                 |
| `Fila N: "X" está vacío`                                                                                                       | A required field (title or description) is empty                                 | Fill in that field for the listed row                                                                               |
| `Fila N: "X": "…" no es una opción válida`                                                                                     | A value is neither an option key nor its label                                   | Use a value from [8.5](#85-field-values-quick-reference); add a missing brand in Console first                      |
| `Fila N: Falta la categoría…` / `Falta "pub_categoryLevel2"…`                                                                  | The category path is missing or stops before the deepest level                   | Fill in every level the category has ([Section 2](#2-listing-categories))                                           |
| `Fila N: "price" debe ser un número positivo`                                                                                  | Price is zero, negative, or not a number                                         | Enter a positive number like `450.00`                                                                               |
| All rows fail with API error                                                                                                   | Integration API credentials are wrong                                            | Contact your administrator to check the server configuration                                                        |
| All rows fail "user not found" (409)                                                                                           | The server's Integration API points at a different marketplace than your account | Admin: ensure the Integration API and the marketplace your users sign into are the same Sharetribe marketplace      |
| "Esta importación ya no está disponible…"                                                                                      | Job data expired, or the server restarted mid-import                             | Jobs expire after 1 hour and don't survive a server restart. Upload the same file again; finished rows are skipped. |

**Errors on individual rows while the import runs.** These appear in the page's errors table, one
row each; the other rows keep going. Uploading the same file again within 24 hours is the fix for
most of them, because finished rows are skipped and half-done ones are completed.

| Message (start)                                                                                            | Meaning and what to do                                                                                             |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| "… ya importados (omitidos)" (summary count)                                                               | Rows already imported from an earlier upload of the same file. Nothing to do.                                      |
| "La creación de esta publicación tardó demasiado…"                                                         | Timed out. If it was created it stays hidden; upload the same file again in a few minutes.                         |
| "La publicación se creó pero no se terminó…"                                                               | Created but not finished (hidden). Upload the same file again to finish it.                                        |
| "Una importación anterior de esta fila todavía…"                                                           | An earlier upload is still working on this row. Wait a few minutes, then upload again.                             |
| "No pudimos comprobar si esta fila ya se había…"                                                           | The duplicate check failed, so the row was skipped to be safe. Try again.                                          |
| "La imagen no es válida o está dañada…"                                                                    | The photo file is corrupt or not a real JPG/PNG/WebP. Replace it in the ZIP.                                       |
| "Esta publicación no tiene fotos y no se pudo cargar…"                                                     | The placeholder photo could not be loaded. Report it to the development team.                                      |
| "No se encontró la cuenta del autor…"                                                                      | The `user_id` (admins) or the uploader's account does not exist in this marketplace. Check the ID and environment. |
| "No tienes permiso…" / "Hubo un conflicto…" / "Demasiadas solicitudes…" / "Ocurrió un error del servidor…" | Sharetribe refused or failed the request. Wait and upload the same file again; escalate if it repeats.             |

---

## 9. Users, Sellers and Stores

Every account is either a **Persona** or a **Tienda**, and both can buy and sell. The user type
decides the wording, menus and onboarding a person sees; a few operator-only user fields add store
features such as the Diseño Local menu. This section is the reference for user types and user
fields, store-seller behaviour, and the welcome popup.

### User types

Console defines two user types (**Console → Build → Users → User types**). There is no buyer-only
type: any signed-in user can buy.

| User type ID      | Console label | Who it is for     | What is different for them                                                                                                                                        |
| ----------------- | ------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `vendedor`        | Persona       | Individual seller | Can set an original ("was") price ([Section 10](#original-price)); sees the Persona welcome popup.                                                                |
| `vendedor-tienda` | Tienda        | Store or brand    | Store wording, store-type tags, the Diseño Local menu, and fewer buyer menu entries (all below); sees the Tienda welcome popup; **cannot** set an original price. |

Both types receive the seller welcome email after signing up, when that email is switched on
([Section 18](#email-and-brevo)). Phone collection at signup is disabled for the first release,
alongside WhatsApp notifications. Checkout and shipping-address forms still require a phone number.

The type is chosen at signup and stored on the account. `vendedor-stock` is still recognized by the
original-price rule in code, but no Console user type uses it; do not assign it. Ask the development
team before changing an existing account's type: its menus, wording and onboarding change with it.

### User fields

User fields are created in **Console → Build → Users → User fields**. The application reads the
fields below by their **field ID**, so the ID must be typed exactly. Do this in Test and in Live;
fields are not copied between environments.

| Field ID                 | Label in Console | Type and scope                                                | User types | Who sets it                    | Used for                                                                 |
| ------------------------ | ---------------- | ------------------------------------------------------------- | ---------- | ------------------------------ | ------------------------------------------------------------------------ |
| `localDesign`            | Local Design     | Enum `true` (Si) / `false` (No); **operator-only** (metadata) | Tienda     | Operator, in Manage → Users    | The Diseño Local menu ([Section 6](#dropdown-3--diseño-local-automatic)) |
| `tipoTienda`             | (store type)     | Enum; **public**; options `local`, `vintage`, `upcycling`     | Tienda     | The store, in profile settings | [Store-type tags](#store-type-tags) on its listings                      |
| `avCommissionPercentage` | Comisión (%)     | Number `0`–`25`; **operator-only** (metadata)                 | Both       | Operator, in Manage → Users    | A negotiated seller commission ([19.6](#196-commission-rate-changes))    |

Rules that apply to every user field:

- **Operator-only (metadata) fields never appear in the signup or profile forms**, even if "display
  in sign-up" is ticked. Only an operator can set them, in Manage → Users.
- **Public fields** can be read by anyone who views the user, so never put anything confidential
  there. Operator-only fields are also readable through Sharetribe's API (see the privacy note in
  [19.6](#196-commission-rate-changes)).
- **Private fields** are visible only to the user themselves. A field the site has to show to other
  people — such as `tipoTienda` — must not be private.
- Leave **Show on profile** off for `localDesign` and `avCommissionPercentage`.

> **Status (2026-12-04).** In Test, all three fields exist as described above. In Live,
> `avCommissionPercentage` has not been created yet (one-time setup in
> [19.6](#196-commission-rate-changes)) and `tipoTienda` is still **private**, so store-type tags
> cannot appear on Live listings until it is public.

The standard Sharetribe fields — display name, first and last name, bio, profile picture and phone
number — are enabled for both types. Store sellers see store wording for the display name, bio and
picture ([Store sellers wording](#store-sellers-tienda-wording)).

### Store-type tags

A Tienda's `tipoTienda` values are shown as small coloured chips over the photo of each of its
listings — on listing cards everywhere and on the listing page gallery. At most three are shown,
coloured in order from a fixed four-colour palette. The chip text is the option **label** of the
Console `tipoTienda` field (today Diseño Local, Vintage, Upcycling), so rewording a label changes
every chip; a new option appears as soon as a store selects it. Persona accounts never show chips.
The screen-reader label of the chip group is the key `StoreTypeTags.ariaLabel`.

### Welcome popup (shown after first registration)

The popup is shown once to new sellers after they register. All fields are optional — leaving a key
blank hides that element. Fill them in via **Console → Content → Translations**.

**When it appears:** It is shown to sellers (account types `vendedor` and `vendedor-tienda`) who
have not yet completed onboarding. It is intentionally **not** shown on the signup page (`/signup`)
so it does not cover the "check your email" confirmation message displayed right after registration
— it appears on the first regular page the seller lands on instead.

**Buttons:** A button only appears when **both** its label and its URL are filled in (e.g.
`primaryButtonLabel` _and_ `primaryButtonUrl`). Leave both blank to hide a button entirely. Clicking
either button — or closing the popup — marks onboarding as complete, so the popup will not appear
again.

**Vendedor popup** (shown to users who registered with the `vendedor` account type):

| Key                                            | What it controls                                                                                  |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `AVWelcomePopup.vendedor.imageUrl`             | URL of the image displayed at the top of the popup. Use a direct image link (e.g. from your CDN). |
| `AVWelcomePopup.vendedor.eyebrow`              | Small uppercase label shown above the title (e.g. "Ya eres parte de Archivo").                    |
| `AVWelcomePopup.vendedor.title`                | Popup heading text.                                                                               |
| `AVWelcomePopup.vendedor.text`                 | Body paragraph below the title.                                                                   |
| `AVWelcomePopup.vendedor.primaryButtonLabel`   | Label for the first (primary) button.                                                             |
| `AVWelcomePopup.vendedor.primaryButtonUrl`     | URL the primary button links to (e.g. `/l/new` to go to the new listing form).                    |
| `AVWelcomePopup.vendedor.secondaryButtonLabel` | Label for the second (secondary) button.                                                          |
| `AVWelcomePopup.vendedor.secondaryButtonUrl`   | URL the secondary button links to (e.g. `/s` for the search page).                                |

**Vendedor-tienda popup** (shown to users who registered with the `vendedor-tienda` account type):

| Key                                                   | What it controls                                |
| ----------------------------------------------------- | ----------------------------------------------- |
| `AVWelcomePopup.vendedor-tienda.imageUrl`             | URL of the image at the top.                    |
| `AVWelcomePopup.vendedor-tienda.eyebrow`              | Small uppercase label shown above the title.    |
| `AVWelcomePopup.vendedor-tienda.title`                | Popup heading text.                             |
| `AVWelcomePopup.vendedor-tienda.text`                 | Body paragraph.                                 |
| `AVWelcomePopup.vendedor-tienda.primaryButtonLabel`   | Primary button label.                           |
| `AVWelcomePopup.vendedor-tienda.primaryButtonUrl`     | Primary button URL (e.g. `/admin/bulk-import`). |
| `AVWelcomePopup.vendedor-tienda.secondaryButtonLabel` | Secondary button label.                         |
| `AVWelcomePopup.vendedor-tienda.secondaryButtonUrl`   | Secondary button URL.                           |

> The popup is shown once per user. After they close it, it will not appear again.

### Store sellers (tienda) wording

Store-seller accounts (user type `vendedor-tienda`) see store-specific wording in signup, profile
settings, and the account sidebar. These are per-user-type key variants — the `…Tienda` suffix —
used alongside the regular keys.

| Area             | Key                                                         | English default            | Spanish default                     | Operator note                                     |
| ---------------- | ----------------------------------------------------------- | -------------------------- | ----------------------------------- | ------------------------------------------------- |
| Signup           | `SignupForm.displayNameLabel`                               | `Display name`             | `Nombre Personalizado`              | Display-name label for regular sellers.           |
| Signup           | `SignupForm.displayNameLabelTienda`                         | `Store name`               | `Nombre de la tienda`               | Display-name label for store sellers.             |
| Signup (social)  | `ConfirmSignupForm.displayNameLabelTienda`                  | `Store name`               | `Nombre de la tienda`               | Same label on the social-signup confirm step.     |
| Profile settings | `ProfileSettingsPage.headingTienda`                         | `Store profile settings`   | `Configuración de perfil de tienda` | Page heading for store sellers.                   |
| Profile settings | `ProfileSettingsForm.displayNameHeadingTienda`              | `Store name`               | `Nombre de la tienda`               | Display-name section heading.                     |
| Profile settings | `ProfileSettingsForm.displayNameLabelTienda`                | `Store name`               | `Nombre de la tienda`               | Display-name input label.                         |
| Profile settings | `ProfileSettingsForm.bioHeadingVendedor`                    | `Your custom description`  | `Tu descripción personalizada`      | Bio heading for regular sellers.                  |
| Profile settings | `ProfileSettingsForm.bioHeadingTienda`                      | `About your store`         | `Acerca de tu tienda`               | Bio heading for store sellers.                    |
| Profile settings | `ProfileSettingsForm.bioPlaceholderTienda`                  | `Tell us about your brand` | `Cuéntanos sobre tu marca`          | Bio textarea placeholder for store sellers.       |
| Profile settings | `ProfileSettingsForm.yourProfilePictureTienda`              | `Store logo`               | `Logo de tienda`                    | Avatar section heading for store sellers.         |
| Account sidebar  | `LayoutWrapperAccountSettingsSideNav.profileTabTitleTienda` | `Store Profile`            | `Perfil de Tienda`                  | Sidebar tab label for store sellers.              |
| Store tags       | `StoreTypeTags.ariaLabel`                                   | `Store type tags`          | `Etiquetas de tipo de tienda`       | Screen-reader label for the store-type tag chips. |

### Store sellers (tienda) hidden menu entries

Store sellers sell through the marketplace rather than buying on it, so three buyer-side entries are
left out of their menus:

| Entry                | Where it is normally shown                                                       |
| -------------------- | -------------------------------------------------------------------------------- |
| **Mis direcciones**  | Account settings sidebar (`/account/my-addresses`).                              |
| **Favoritos**        | Profile dropdown, mobile menu, the account tab strip, and the topbar heart icon. |
| **Compras** (Orders) | The left sidebar inside the inbox (`/inbox/orders`).                             |

The **inbox itself stays visible** for store sellers — the topbar envelope, the mobile menu's inbox
row, and the **Ventas** (Sales) tab all work as usual, because that is where they read messages
about their own sales. Only the Orders tab is dropped from the inbox sidebar, and the envelope
always opens on Ventas for them.

This is a **display rule only** — nothing is deleted or blocked. All three destinations stay
reachable by typing the URL, and anything already saved (an address, favorites, past orders) is
untouched and reappears if the account's user type is changed back. There is no per-user switch: the
rule follows the `vendedor-tienda` user type, so changing what a given account sees means changing
its user type ([User types](#user-types) — ask the development team first).

If a store seller reports that they cannot find their favorites or the Compras tab, this is the
expected behaviour, not a fault.

---

## 10. Listing Form and Listing Page

Sellers create a listing at `/l/new` (reached from **VENDE** → "Subir un Producto",
[Section 14](#14-upload-chooser-page-create-type)). This section explains the form's custom parts,
the rules it enforces, and what buyers see on the listing page, so you can answer seller questions
and edit the wording.

### The listing form, step by step

The `av-listing` type uses a two-step form; there is no delivery or location step, because every
product ships and shipping is switched on automatically when the listing is saved.

| Step                   | What the seller fills in                                                                                                    | Rules                                                                                                   |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| **1. Details**         | Photos, title, description, category, and the listing fields ([Section 3](#3-listing-fields))                               | **3 to 10 photos**; the category must reach its deepest level; fields marked required must be filled in |
| **2. Pricing & stock** | Price, optional original price (Persona only), package size, and the earnings estimate. The listing is published from here. | Price at least the minimum listing price (**\$20.00**); original price higher than the price            |

Sellers must also complete their Stripe payout details before a listing can be published, and set a
shipping-origin address before buyers can get a shipping quote
([Section 11](#11-checkout-shipping-and-labels)). Sellers without a shipping origin see a reminder
banner on **Manage listings**.

**Photos.** Photos are uploaded inside the Details step, and sellers can drag them to reorder; the
first photo is the one shown on listing cards. The first four places carry captions — front, back,
label or detail, selfie — that guide the seller but are not enforced. Photos beyond the tenth are
refused with a message. Listings imported in bulk without photos show a placeholder image until the
seller replaces it ([8.4](#image-columns)).

### Original price

A Persona seller may enter the item's original retail price. It is shown struck through next to the
price on the listing page and on listing cards, as long as it is higher than the price; the form
refuses a lower or equal value. Tienda sellers do not see the field. Bulk import applies the same
higher-than-price rule (column `Precio Original` or `pub_originalPrice`), but not the Persona-only
restriction: an imported row can set an original price for any seller.

### Package size

The Pricing & stock step shows a **Talla de paquete** (package size) selector — S, M or L, with
their dimensions — preset from the listing's category. The seller can change it; it determines the
parcel used for the live shipping quote. See [Package sizes](#package-sizes) for the sizes, the
category rules, and the operator-only `especial` and lock settings.

### Earnings estimator

Under the price, the **Ganancias Estimadas** card shows the seller's fee and what they will receive:
_Comisión del marketplace (22% + \$15.00)_, or the seller's own percentage, then **Tus ganancias**.
The percentage comes from Console (Build → Transactions) or the seller's **Comisión (%)** field; the
fixed fee is a deployment setting. See [19.6](#196-commission-rate-changes) for the full rules and
[Commission settings](#commission-and-seller-earnings-estimator).

### Listing page

The layout is chosen in **Console → Design → Layout**: Archivo Vintach uses the **carousel**
listing-page layout and a cropped **3:4** listing image (on cards and in the gallery). With that
layout the page shows:

- the photo gallery, with the favorites heart and any store-type tags on top;
- a curated attribute summary — brand, sizes, condition, colours, category and género — where each
  value is a link to the matching search, followed by the start of the description with **Ver más**
  / **Ver menos**;
- the price (and struck-through original price), **Comprar ahora**, **Agregar al carrito**
  ([Section 13](#13-shopping-bag)) and a **Chat** button that opens a message to the seller;
- "Publicado hace …" (how long ago the listing was published), the seller, and reviews.

The listing's `tags` are always listed with the other fields, even when the Console field is set to
hide them. Below 1024 px the buy buttons move to a bar fixed at the bottom of the screen.

### Listing field controls

Wording of the custom size, colour and brand pickers in the Details step
([Section 3](#3-listing-fields)).

| Area           | Key                                    | English default       | Spanish default          | Operator note                                                |
| -------------- | -------------------------------------- | --------------------- | ------------------------ | ------------------------------------------------------------ |
| Size selector  | `ListingField.allSizes.group.standard` | `Clothing (Standard)` | `Ropa (Estándar)`        | Group heading for standard letter sizes.                     |
| Size selector  | `ListingField.allSizes.group.mx`       | `Clothing (MX)`       | `Ropa (MX)`              | Group heading for Mexican numeric sizes.                     |
| Size selector  | `ListingField.allSizes.group.us`       | `Clothing (US)`       | `Ropa (US)`              | Group heading for US numeric sizes.                          |
| Size selector  | `ListingField.allSizes.group.jeans`    | `Jeans`               | `Jeans`                  | Group heading for jeans waist sizes.                         |
| Size selector  | `ListingField.allSizes.group.curvy`    | `Curvy Sizes`         | `Tallas Curvy`           | Group heading for curvy sizes.                               |
| Size selector  | `ListingField.allSizes.group.shoes`    | `Shoes (US / MX)`     | `Calzado (US / MX)`      | Group heading for US / Mexican shoe sizes (half sizes).      |
| Size selector  | `ListingField.allSizes.group.rings`    | `Rings`               | `Anillos`                | Group heading for ring sizes.                                |
| Size selector  | `FieldGroupedMultiSelect.placeholder`  | `Select sizes…`       | `Selecciona tallas…`     | Empty field placeholder.                                     |
| Size selector  | `FieldGroupedMultiSelect.clearAll`     | `Clear all`           | `Borrar todo`            | Clear all selected sizes button.                             |
| Size selector  | `FieldGroupedMultiSelect.expand`       | `Expand`              | `Expandir`               | Collapsed dropdown toggle label.                             |
| Size selector  | `FieldGroupedMultiSelect.collapse`     | `Collapse`            | `Contraer`               | Expanded dropdown toggle label.                              |
| Size selector  | `FieldGroupedMultiSelect.removeOption` | `Remove {label}`      | `Quitar {label}`         | Chip remove button. `{label}` is the selected size.          |
| Color selector | `FieldColorDropdown.placeholder`       | `Select colors…`      | `Selecciona colores…`    | Empty color field placeholder.                               |
| Color selector | `FieldColorDropdown.title`             | `Select Color`        | `Seleccionar Color`      | Dropdown panel heading.                                      |
| Color selector | `FieldColorDropdown.clearAll`          | `Clear all`           | `Borrar todo`            | Clear-all-selected-colors button.                            |
| Color selector | `FieldColorDropdown.expand`            | `Expand`              | `Expandir`               | Collapsed dropdown toggle label.                             |
| Color selector | `FieldColorDropdown.collapse`          | `Collapse`            | `Contraer`               | Expanded dropdown toggle label.                              |
| Size selector  | `FieldGroupedMultiSelect.maxHint`      | `Select up to {max}`  | `Selecciona hasta {max}` | Hint shown when the field caps how many sizes can be picked. |
| Brand selector | `FieldSearchableSelect.placeholder`    | `Search brand…`       | `Buscar marca…`          | Empty brand field placeholder.                               |
| Brand selector | `FieldSearchableSelect.clear`          | `Clear`               | `Borrar`                 | Clear (×) button.                                            |
| Brand selector | `FieldSearchableSelect.expand`         | `Expand`              | `Expandir`               | Collapsed dropdown toggle label.                             |
| Brand selector | `FieldSearchableSelect.collapse`       | `Collapse`            | `Contraer`               | Expanded dropdown toggle label.                              |

### Listing form — photos and pricing

Wording of the photo uploader (Details step) and of the Pricing & stock step.

| Area                  | Key                                                       | English default                                                       | Spanish default                                                            | Operator note                                                                                      |
| --------------------- | --------------------------------------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Photo upload (inline) | `EditListingDetailsPanel.photosTitle`                     | `Photos`                                                              | `Subir Fotos`                                                              | Section heading above the inline photo uploader. Displayed in ALL CAPS by CSS.                     |
| Details form heading  | `EditListingDetailsPanel.detailsTitle`                    | `Detalles del producto`                                               | `Detalles del producto`                                                    | Section heading above the details fields (below the photo uploader). Displayed in ALL CAPS by CSS. |
| Photo upload (inline) | `EditListingDetailsPanel.photosMinRequired`               | `Add at least 3 photos to continue.`                                  | `Agrega almenos 3 fotos.`                                                  | Validation message when too few photos are uploaded.                                               |
| Photo upload (inline) | `EditListingDetailsPanel.photosAddTip`                    | `You can add up to 10 photos.`                                        | `Máximo 10 fotos.`                                                         | Helper text under the uploader.                                                                    |
| Photo upload (inline) | `EditListingDetailsPanel.photosMaxReached`                | `Maximum of 10 photos reached.`                                       | `El máximo de 10 fotos se ha alcanzado.`                                   | Shown when the photo limit is hit.                                                                 |
| Photo upload (inline) | `EditListingDetailsPanel.photosUploadInProgress`          | `Please wait for all photos to finish uploading.`                     | `Espera a que todas los fotos terminen de cargarse.`                       | Shown while photos are still uploading.                                                            |
| Original price field  | `EditListingPricingForm.originalPrice`                    | `Original Price (optional)`                                           | `Precio Original (opcional)`                                               | Booking-style pricing form only; not shown for `av-listing` (see the "Pricing (with stock)" rows). |
| Original price field  | `EditListingPricingForm.originalPricePlaceholder`         | `Add original price…`                                                 | `Agrega el precio original…`                                               | Booking-style pricing form only.                                                                   |
| Earnings estimator    | `EarningsEstimator.title`                                 | `Estimated Earnings`                                                  | `Ganancias Estimadas`                                                      | Card heading in the pricing panel.                                                                 |
| Earnings estimator    | `EarningsEstimator.listingPrice`                          | `Listing price`                                                       | `Precio del producto`                                                      | Row label for the listing price.                                                                   |
| Earnings estimator    | `EarningsEstimator.marketplaceFeeLabel`                   | `Marketplace fee`                                                     | `Comisión del marketplace`                                                 | Row label for the marketplace commission.                                                          |
| Earnings estimator    | `EarningsEstimator.stripeFee`                             | `Payment processing`                                                  | `Procesamiento de pago`                                                    | Row label for the Stripe fee. Not shown on the `av-listing` pricing step (booking form only).      |
| Earnings estimator    | `EarningsEstimator.yourEarnings`                          | `Your earnings`                                                       | `Tus ganancias`                                                            | Row label for the net earnings.                                                                    |
| Earnings estimator    | `EarningsEstimator.enterPrice`                            | `Enter a price to see estimated earnings.`                            | `Ingresa un precio para ver las ganancias estimadas.`                      | Shown before a price is entered.                                                                   |
| Earnings estimator    | `EarningsEstimator.disclaimer`                            | `This is an estimate. Actual fees may vary.`                          | `Esta es una estimación. Las comisiones reales pueden variar.`             | Small disclaimer below the estimate.                                                               |
| Photo upload (inline) | `EditListingDetailsPanel.photoLabel1`                     | `Front photo`                                                         | `Foto frontal`                                                             | Caption under photo slot 1.                                                                        |
| Photo upload (inline) | `EditListingDetailsPanel.photoLabel2`                     | `Back photo`                                                          | `Foto posterior`                                                           | Caption under photo slot 2.                                                                        |
| Photo upload (inline) | `EditListingDetailsPanel.photoLabel3`                     | `Label or detail`                                                     | `Etiqueta o detalle`                                                       | Caption under photo slot 3.                                                                        |
| Photo upload (inline) | `EditListingDetailsPanel.photoLabel4`                     | `Selfie (optional)`                                                   | `Selfie (si quieres)`                                                      | Caption under photo slot 4.                                                                        |
| Photo upload (inline) | `EditListingDetailsPanel.photosTipText`                   | `Learn how to take the best photos {link}.`                           | `Aprende a tomar las mejores fotos {link}.`                                | Tip under the uploader; `{link}` renders the link text below.                                      |
| Photo upload (inline) | `EditListingDetailsPanel.photosTipLinkText`               | `here`                                                                | `aquí`                                                                     | Link text inside the photos tip.                                                                   |
| Pricing (with stock)  | `EditListingPricingAndStockForm.originalPrice`            | `Original Price (optional)`                                           | `Precio Original (Opcional)`                                               | "Was" price label on the pricing + stock panel.                                                    |
| Pricing (with stock)  | `EditListingPricingAndStockForm.originalPricePlaceholder` | `Add original price…`                                                 | `Cuanto te costó?`                                                         | Placeholder for that original price input.                                                         |
| Photo upload (inline) | `EditListingDetailsPanel.photosLimitSkipped`              | `{count, plural, one {# photo was} other {# photos were}} not added…` | `No {count, plural, one {se agregó # foto} other {se agregaron # fotos}}…` | Shown when more than 10 photos are added. Keep the plural part.                                    |
| Pricing (with stock)  | `EditListingPricingAndStockForm.originalPriceTooLow`      | `The original price must be higher than the listing price.`           | `El precio original debe ser mayor que el precio del anuncio.`             | Shown when the original price is not above the price.                                              |
| Package size          | `EditListingPricingForm.packageSizeLabel`                 | `Package size`                                                        | `Talla de paquete`                                                         | Label of the package-size selector on the pricing + stock step.                                    |
| Package size          | `EditListingPricingForm.packageSize.S`, `.M`, `.L`        | `S — 25×20×8 cm · ≤0.5 kg · padded envelope` …                        | `S — 25×20×8 cm · ≤0.5 kg · sobre acolchado` …                             | The three options. Keep the dimensions in step with [Package sizes](#package-sizes).               |

### Listing page wording

| Area              | Key                              | English default        | Spanish default        | Operator note                                                      |
| ----------------- | -------------------------------- | ---------------------- | ---------------------- | ------------------------------------------------------------------ |
| Listing page      | `ListingPage.chat`               | `Chat`                 | `Chat`                 | Button that opens a message to the seller.                         |
| Listing page      | `ListingPage.publishedRelative`  | `Published {relative}` | `Publicado {relative}` | Publication age; `{relative}` becomes, for example, "hace 3 días". |
| Attribute summary | `AVListingDetails.categoryLabel` | `Category`             | `Categoría`            | Label of the category line.                                        |
| Attribute summary | `AVListingDetails.showMore`      | `Show more`            | `Ver más`              | Expands the description excerpt.                                   |
| Attribute summary | `AVListingDetails.showLess`      | `Show less`            | `Ver menos`            | Collapses it again.                                                |

---

## 11. Checkout, Shipping and Labels

Every Archivo Vintach purchase is shipped within Mexico. Shipping is quoted live from the carrier
(eShip) at checkout, the buyer pays it with the item, and after payment the seller prints a carrier
label from the sale page. This section explains each step, the deadlines that follow, and the
wording you can change. For support procedures see [19.7](#197-shipping-and-label-support); for the
server settings see [Shipping settings](#shipping-eship).

### Package sizes

Each listing has a package size that sets the parcel sent to the carrier for the quote and label.

| Size       | Parcel                      | Max weight | Assigned automatically to                                                                                                |
| ---------- | --------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------ |
| `S`        | 25 × 20 × 8 cm, polymailer  | 0.5 kg     | Lencería / pijama, De baño, Bolsas → Clutch, Bolsas → Carteras                                                           |
| `M`        | 35 × 30 × 10 cm, medium box | 1.0 kg     | **Everything else** (the default), including new categories                                                              |
| `L`        | 50 × 40 × 15 cm, large box  | 1.5 kg     | Chamarras / Abrigos / Sacos, Totes, Mochilas casuales and de deporte, Tenis casuales and deportivos, all Botas and Botín |
| `especial` | —                           | —          | Never automatic: set by an operator for items that cannot ship as S/M/L                                                  |

How a listing's size is decided:

1. The seller's choice in the Pricing & stock step ([Section 10](#package-size)), which is saved on
   the listing — so changing the listing's category later does not change a size already saved.
2. Otherwise, the category rule above (the most specific category wins).
3. Otherwise, `M`.

**Operator-only settings**, made by editing the listing's public data in **Console → Manage →
Listings**:

- `avPackageSize` = `especial` — no automatic quote or label: buyers see **Contactar AV** and the
  shipment is arranged by hand. The seller no longer sees the size selector.
- `avPackageSizeLocked` = `true` — the seller can see but not change the size.

The category rules come from `docs/data/categoria-paquete.csv`; changing them, or the box
dimensions, is a development change.

### What the buyer sees at checkout

The checkout (step shown after the buyer clicks **Comprar ahora**) has these AV-specific parts:

1. **Shipping address form** — a Mexico-only address layout: Nombre, Calle, Número Exterior / Número
   Interior, Colonia, C.P. / Ciudad, Estado (a dropdown of the 32 Mexican states) and Teléfono. The
   country is always Mexico, so there is no country field. The list of states is fixed in code. If
   the buyer saved an address under **Mis direcciones** (`/account/my-addresses`), the form starts
   filled in with it.
2. **Delivery options (live quote)** — once the address is complete, the platform requests a **live
   shipping quote** from the carrier (eShip) using the listing's [package size](#package-sizes)
   (S/M/L) and the buyer's address. The buyer then picks **Express** (the cheapest rate delivered in
   1–3 days) or **Estándar** (the cheapest rate taking 4 or more days). If both cost the buyer the
   same, only one card is shown, labelled **Estándar**, using the faster rate. If the carrier
   returns no rate in one of the two ranges, that card is not shown. Buyer prices include a margin
   buffer over the raw carrier cost. Prices are **not** set in the Console — they come from the
   carrier in real time. The **Pay** button stays disabled until a delivery option is chosen. When
   the server-only `ESHIP_WEB_DEBUG=true` flag is enabled, every raw carrier rate is also listed
   below the cards. The list is hidden by default; keep this flag off in Live.
3. **Confirm-with-seller notice** — an amber notice box sits directly below the two delivery
   options, reminding the buyer that same-day dispatch isn't guaranteed and that they should message
   the seller. It has a bold title line and a body line, both editable (`AVShippingSelector.notice*`
   in the table below); there is no button. It appears only once priced options are shown, so it is
   absent while the quote loads and on the _Contactar AV_ fallback. Blanking **both** keys removes
   the box.
4. **No automatic quote → Contactar AV** — if the seller hasn't set a shipping-origin address, the
   item is package size **especial**, or the carrier can't be reached, the buyer sees a retry and/or
   a **Contactar a AV** button instead of priced options (they cannot complete an automatic
   purchase).

> **Seller requirement:** each seller must set their **shipping-origin address** under **Account →
> Dirección de origen** (`/account/shipping-origin`). Without it, their listings can't be quoted and
> buyers see _Contactar a AV_. Sellers missing it get a reminder banner on **Manage listings**.

### After the sale: label, pickup email and deadlines

**The shipping label.** On the sale detail page (**My Sales → open a sale**) the seller manages the
carrier label. By default the seller buys it themselves with a **Generar guía** button; once bought,
that becomes a **Descargar guía** button to download the label PDF (an error note shows if a
purchase fails). If **Auto-buy labels** (`ESHIP_LABEL_AUTOBUY`, [Section 18](#shipping-eship)) is
turned on, the label is bought automatically after confirmed payment, so the seller usually sees
**Descargar guía** immediately. A definitive failure may be retried with **Generar guía**; an
unknown outcome must be checked in eShip before an allowlisted operator releases a retry. Buyers
never see this control, and it does not appear for _especial_ (Contactar AV) sales. Support staff
listed under **Label retry operators** ([Section 18](#shipping-eship)) can buy/retry the label for
any seller's sale. There is no operator label screen: cross-seller and unknown-outcome actions
require the approved authenticated API/engineering procedure after eShip reconciliation. The keys
are `AVShippingLabel.*` (see below).

When the eShip carrier reports **TRANSIT / picked_up**, the buyer receives one native Sharetribe
email with the provider's tracking link. This internal email transition leaves the transaction in
its existing **purchased** or **delivered** state and does not start, reset, or accelerate refund or
payout timers. The feature applies only to orders initiated after the updated hosted purchase
process alias is activated.

> **Shipping deadline: 7 days.** Once an order is paid, the seller has **7 days** to mark it as
> shipped/delivered. If they don't, the order is **canceled automatically** and the buyer receives a
> full refund. The seller gets reminder emails on **day 3** and a last-chance warning on **day 5**
> (Sharetribe built-in emails; Spanish copy for `PurchaseShippingReminder.*` and
> `PurchaseShippingReminderFinal.*` is managed under **Console → Content → Email texts**).

> **Confirmation deadline: 7 days.** Once an order is marked shipped/delivered, the buyer has **7
> days** to confirm receipt. If they don't, the order is confirmed **automatically** and the seller
> is paid out — buyers get a reminder email on **day 5** (`PurchaseMarkOrderReceivedReminder.*`).
> This window was 14 days until 2026-08-14.

### Customizing the checkout and shipping wording

Delivery options (`AVShippingSelector.*`), seller origin, saved buyer address and shipping label:

| Area             | Key                                                          | English meaning                                      | Spanish (shipped)                               | Operator note                                                                        |
| ---------------- | ------------------------------------------------------------ | ---------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------ |
| Delivery options | `AVShippingSelector.express`                                 | `Express`                                            | `Express`                                       | 1–3 day bucket label.                                                                |
| Delivery options | `AVShippingSelector.estandar`                                | `Standard`                                           | `Estándar`                                      | 4+ day bucket label (also the single card when prices tie).                          |
| Delivery options | `AVShippingSelector.days`                                    | `{days} days`                                        | `{days} días`                                   | Transit-time note on each option.                                                    |
| Delivery options | `AVShippingSelector.loading`                                 | `Calculating shipping…`                              | `Calculando envío…`                             | Shown while the quote loads.                                                         |
| Delivery options | `AVShippingSelector.errorTransient`                          | `We couldn't calculate shipping right now.`          | `No pudimos calcular el envío en este momento.` | Transient carrier error (shows **Retry**).                                           |
| Delivery options | `AVShippingSelector.errorPermanent`                          | `Automatic shipping isn't available…`                | `El envío automático no está disponible…`       | No origin / especial (shows **Contactar**).                                          |
| Delivery options | `AVShippingSelector.retry`                                   | `Try again`                                          | `Reintentar`                                    | Retry button on a transient error.                                                   |
| Delivery options | `AVShippingSelector.contactSeller`                           | `Contact AV`                                         | `Contactar al vendedor`                         | Fallback button when no quote is possible.                                           |
| Delivery options | `AVShippingSelector.noticeTitle`                             | `Remember to confirm with the seller.`               | `Recuerda confirmar con la vendedora.`          | Bold first line of the amber notice under the options. Blank to hide the line.       |
| Delivery options | `AVShippingSelector.noticeText`                              | `Same-day shipping isn't guaranteed…`                | `Escríbele al vendedor para confirmar…`         | Body copy of the same notice. Blank **both** notice keys to remove the box entirely. |
| Delivery options | `AVShippingSelector.rawListTitle`                            | `All available rates`                                | `Todas las tarifas disponibles`                 | Debug-only raw-rate heading (`ESHIP_WEB_DEBUG=true`).                                |
| Seller origin    | `ShippingOriginPage.heading`                                 | `Shipping origin address`                            | `Dirección de origen de envíos`                 | Account settings page heading.                                                       |
| Seller origin    | `ShippingOriginBanner.message`                               | `Add your shipping origin address…`                  | `Agrega tu dirección de origen…`                | Manage-listings reminder banner.                                                     |
| Seller origin    | `ShippingOriginBanner.cta`                                   | `Complete address`                                   | `Completar dirección`                           | Reminder banner button.                                                              |
| Seller origin    | `ShippingOriginPage.title`                                   | `Shipping origin address`                            | `Dirección de origen de envíos`                 | Browser tab title.                                                                   |
| Seller origin    | `ShippingOriginPage.intro`                                   | `We use this address to quote shipping…`             | `Usamos esta dirección para cotizar el envío…`  | Intro paragraph.                                                                     |
| Seller origin    | `ShippingOriginPage.submit`                                  | `Save address`                                       | `Guardar dirección`                             | Save button.                                                                         |
| Seller origin    | `ShippingOriginPage.saveSuccess`                             | `Shipping origin saved.`                             | `Dirección de origen guardada.`                 | Success message.                                                                     |
| Seller origin    | `ShippingOriginPage.saveError`                               | `Could not save your shipping origin…`               | `No pudimos guardar tu dirección de origen…`    | Error message.                                                                       |
| Seller origin    | `LayoutWrapperAccountSettingsSideNav.shippingOriginTabTitle` | `Shipping origin`                                    | `Dirección de origen`                           | Account sidebar tab.                                                                 |
| Buyer address    | `MyAddressesPage.title`                                      | `My addresses`                                       | `Mis direcciones`                               | Browser tab title.                                                                   |
| Buyer address    | `MyAddressesPage.heading`                                    | `My shipping address`                                | `Mi dirección de envío`                         | Page heading.                                                                        |
| Buyer address    | `MyAddressesPage.intro`                                      | `Save your shipping address so checkout…`            | `Guarda tu dirección de envío para que…`        | Intro paragraph.                                                                     |
| Buyer address    | `MyAddressesPage.submit`                                     | `Save address`                                       | `Guardar dirección`                             | Save button.                                                                         |
| Buyer address    | `MyAddressesPage.saveSuccess`                                | `Address saved.`                                     | `Dirección guardada.`                           | Success message.                                                                     |
| Buyer address    | `MyAddressesPage.saveError`                                  | `Could not save your address…`                       | `No pudimos guardar tu dirección…`              | Error message.                                                                       |
| Buyer address    | `LayoutWrapperAccountSettingsSideNav.myAddressesTabTitle`    | `My addresses`                                       | `Mis Direcciones`                               | Account sidebar tab.                                                                 |
| Shipping label   | `AVShippingLabel.heading`                                    | `Shipping label`                                     | `Guía de envío`                                 | Heading above the label control (sale detail page).                                  |
| Shipping label   | `AVShippingLabel.download`                                   | `Download label`                                     | `Descargar guía`                                | Button to download the purchased label PDF.                                          |
| Shipping label   | `AVShippingLabel.generate`                                   | `Generate label`                                     | `Generar guía`                                  | Retry button when no label is bought yet / it failed.                                |
| Shipping label   | `AVShippingLabel.generating`                                 | `Generating…`                                        | `Generando…`                                    | Shown on the button while a retry runs.                                              |
| Shipping label   | `AVShippingLabel.error`                                      | `The label couldn't be generated. Please try again.` | `No se pudo generar la guía. Intenta de nuevo.` | Error under the button after a failed retry.                                         |
| Shipping label   | `AVShippingLabel.notAllowed`                                 | `A label can't be generated for this order…`         | `No es posible generar la guía de este pedido…` | Error after the server refused the label (not a retryable failure).                  |

The address text below is operator-editable. These are AV-owned keys, so they will **not** appear in
Console until you add them (use **Add translation** — see
[How to update a string](#how-to-update-a-string-in-the-console)). Número Interior is the only
optional field; everything else is required.

| Area         | Key                                     | English meaning                | Spanish (shipped)                    | Operator note                           |
| ------------ | --------------------------------------- | ------------------------------ | ------------------------------------ | --------------------------------------- |
| Address form | `ShippingDetails.mxTitle`               | `Shipping Address`             | `Dirección de Envío`                 | Form heading.                           |
| Address form | `ShippingDetails.mxNameLabel`           | `Name`                         | `Nombre`                             | Recipient name label.                   |
| Address form | `ShippingDetails.mxNamePlaceholder`     | `Name of the recipient`        | `Nombre de quien recibe`             | Recipient name placeholder.             |
| Address form | `ShippingDetails.mxNameRequired`        | `Name is required.`            | `El nombre es obligatorio.`          | Validation message.                     |
| Address form | `ShippingDetails.mxStreetLabel`         | `Street`                       | `Calle`                              | Street label.                           |
| Address form | `ShippingDetails.mxStreetPlaceholder`   | `Street`                       | `Calle`                              | Street placeholder.                     |
| Address form | `ShippingDetails.mxStreetRequired`      | `Street is required.`          | `La calle es obligatoria.`           | Validation message.                     |
| Address form | `ShippingDetails.mxExteriorLabel`       | `Exterior Number`              | `Número Exterior`                    | Exterior number label.                  |
| Address form | `ShippingDetails.mxExteriorPlaceholder` | `Exterior Number`              | `Número Exterior`                    | Exterior number placeholder.            |
| Address form | `ShippingDetails.mxExteriorRequired`    | `Exterior number is required.` | `El número exterior es obligatorio.` | Validation message.                     |
| Address form | `ShippingDetails.mxInteriorLabel`       | `Interior Number`              | `Número Interior`                    | Interior number label (optional field). |
| Address form | `ShippingDetails.mxInteriorPlaceholder` | `Interior Number`              | `Número Interior`                    | Interior number placeholder.            |
| Address form | `ShippingDetails.mxColoniaLabel`        | `Neighborhood`                 | `Colonia`                            | Colonia label.                          |
| Address form | `ShippingDetails.mxColoniaPlaceholder`  | `Neighborhood`                 | `Colonia`                            | Colonia placeholder.                    |
| Address form | `ShippingDetails.mxColoniaRequired`     | `Neighborhood is required.`    | `La colonia es obligatoria.`         | Validation message.                     |
| Address form | `ShippingDetails.mxPostalLabel`         | `Postal Code`                  | `C.P.`                               | Postal code label.                      |
| Address form | `ShippingDetails.mxPostalPlaceholder`   | `Postal Code`                  | `C.P.`                               | Postal code placeholder.                |
| Address form | `ShippingDetails.mxPostalRequired`      | `Postal code is required.`     | `El código postal es obligatorio.`   | Validation message.                     |
| Address form | `ShippingDetails.mxCityLabel`           | `City`                         | `Ciudad`                             | City label.                             |
| Address form | `ShippingDetails.mxCityPlaceholder`     | `City`                         | `Ciudad`                             | City placeholder.                       |
| Address form | `ShippingDetails.mxCityRequired`        | `City is required.`            | `La ciudad es obligatoria.`          | Validation message.                     |
| Address form | `ShippingDetails.mxStateLabel`          | `State`                        | `Estado`                             | Estado dropdown label.                  |
| Address form | `ShippingDetails.mxStatePlaceholder`    | `Select...`                    | `Select...`                          | Empty dropdown option.                  |
| Address form | `ShippingDetails.mxStateRequired`       | `State is required.`           | `El estado es obligatorio.`          | Validation message.                     |
| Address form | `ShippingDetails.mxPhoneLabel`          | `Phone`                        | `Teléfono`                           | Phone label.                            |
| Address form | `ShippingDetails.mxPhonePlaceholder`    | `+52 55 1234 5678`             | `+52 55 1234 5678`                   | Phone placeholder.                      |
| Address form | `ShippingDetails.mxPhoneRequired`       | `Phone is required.`           | `El teléfono es obligatorio.`        | Validation message.                     |

---

## 12. Favorites (Wish List)

Favorites let a shopper save listings they like and revisit them later from a personal page. It
works like a "wish list" or "likes" feature. **There is nothing to configure** — it is on by
default. This section explains how it behaves so you can support users and, if you wish, customize
the wording.

### What the shopper sees

- **Heart button on every listing card.** A small heart appears in the top-right corner of each
  listing card everywhere cards are shown — search results, the landing page carousels, the Hot
  List, category pages, and profile pages. Clicking it saves (or unsaves) the listing. Clicking the
  heart does **not** open the listing; it only toggles the favorite.
- **Heart button on the listing page.** The individual listing page shows a heart in the top-right
  of the photo gallery. It stays in sync with the heart on the cards — favoriting in one place
  updates the other.
- **The Favorites page (`/favorites`).** A dedicated page that lists every listing the shopper has
  favorited, shown in the same grid layout and card style as search results, newest favorite first.

### How a shopper reaches the Favorites page

The favorites page is linked from four places (all created automatically). Store sellers
(`vendedor-tienda`) see none of them — see
[hidden menu entries](#store-sellers-tienda-hidden-menu-entries):

| Location                     | What it looks like                                                |
| ---------------------------- | ----------------------------------------------------------------- |
| **Desktop top bar**          | A black **heart icon**, between the envelope and bag icons.       |
| **Desktop profile dropdown** | A "Favorites" entry in the avatar dropdown menu.                  |
| **Mobile menu**              | A "Favorites" entry in the slide-out mobile menu.                 |
| **Account sidebar**          | A "Favorites" tab alongside My Purchases / My Sales / My Balance. |

### Rules and behavior

- **Sign-in required.** Favorites are tied to a user account. If a signed-out visitor clicks a
  heart, they are sent to the sign-up page. There is no "guest" favorites list.
- **Private to each user.** A user's favorites are visible only to that user. Sellers cannot see who
  favorited their listings, and there is no public "likes" count on listings.
- **Limit of 100.** A shopper can keep up to 100 favorites. Adding the 101st automatically removes
  the oldest one.
- **Deleted or closed listings disappear.** If a favorited listing is later removed or closed, it
  simply stops showing on the favorites page — no action is needed from the shopper or operator.
- **Nothing for the operator to manage.** Favorites are stored on each user's own profile. They do
  not appear in the Console listing data, and there is no admin screen for them.

### Customizing the wording

All favorites text can be changed via **Console → Content → Translations** (see
[Section 16](#how-to-update-a-string-in-the-console) for how translations work). The navigation
labels are also listed in the [Navigation](#navigation) table in Section 16.

| Area            | Key                                  | English default                                                                   | Spanish default                                                                            | Operator note                                                  |
| --------------- | ------------------------------------ | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| Heart button    | `FavoriteButton.addToFavorites`      | `Add to favorites`                                                                | `Agregar a favoritos`                                                                      | Tooltip/label shown when a listing is not favorited.           |
| Heart button    | `FavoriteButton.removeFromFavorites` | `Remove from favorites`                                                           | `Quitar de favoritos`                                                                      | Tooltip/label shown when a listing is favorited.               |
| Desktop top bar | `TopbarDesktop.favoritesLink`        | `Favorites`                                                                       | `Favoritos`                                                                                | Heart icon tooltip in the top bar; also the profile-menu link. |
| Mobile menu     | `TopbarMobileMenu.favoritesLink`     | `Favorites`                                                                       | `Favoritos`                                                                                | Mobile menu link.                                              |
| Account sidebar | `UserNav.favorites`                  | `Favorites`                                                                       | `Favoritos`                                                                                | Account sidebar tab.                                           |
| Favorites page  | `FavoritesPage.title`                | `Favorites`                                                                       | `Favoritos`                                                                                | Browser tab / page title.                                      |
| Favorites page  | `FavoritesPage.heading`              | `My favorites`                                                                    | `Mis favoritos`                                                                            | Heading at the top of the page.                                |
| Favorites page  | `FavoritesPage.noFavorites`          | `You haven't liked any listings yet. Tap the heart on a listing to save it here.` | `Aún no has guardado ningún artículo. Toca el corazón en un artículo para guardarlo aquí.` | Empty state (no favorites yet).                                |
| Favorites page  | `FavoritesPage.queryError`           | `Loading favorites failed. Please try again.`                                     | `No se pudieron cargar tus favoritos. Inténtalo de nuevo.`                                 | Error state.                                                   |

---

## 13. Shopping Bag

The shopping bag lets a shopper collect listings they intend to buy and check them out one at a
time. It behaves like a "cart" / "wishlist to buy". **There is nothing to configure** — it is on by
default. This section explains how it works so you can support shoppers and, if you wish, customize
the wording.

> **Bag vs. Favorites:** the **bag** is for items a shopper plans to buy now (checkout from it); the
> **favorites/wish list** ([Section 12](#12-favorites-wish-list)) is for items they want to save for
> later. They are separate lists.

### What the shopper sees

- **"Add to bag" button on the listing page.** On a product listing, below the "Comprar ahora" (Buy
  now) button, a full-width **Add to bag** button adds the item to the bag. Once added it reads **In
  your bag**; clicking again removes it.
- **Bag icon in the top bar.** A black bag icon (with a small blue badge showing how many items are
  in the bag) sits to the right of the Favorites heart, just before the profile menu. It is visible
  to everyone, including signed-out visitors. Clicking it opens the full bag page (`/bag`).
- **Bag dropdown (quick view).** Hovering the bag icon (when the bag has items), or adding an item,
  opens a small dropdown under the icon listing the bag's contents. Each row shows the seller, a
  thumbnail, title, price, size, a **Remove** action, a per-item **total**, and a **Checkout**
  button. A **Go to bag** link opens the full page. The dropdown closes on clicking away, pressing
  Escape, or navigating to another page.
- **The Bag page (`/bag`).** A full page listing every item in the bag using the same item cards as
  the dropdown (seller, image, title, price, size, remove, per-item total, and checkout).

### How a shopper reaches the bag

| Location            | What it looks like                                     |
| ------------------- | ------------------------------------------------------ |
| **Desktop top bar** | The bag icon with the item-count badge → opens `/bag`. |
| **Mobile menu**     | A "My bag" entry in the slide-out menu.                |
| **Direct URL**      | `/bag`.                                                |

### Rules and behavior

- **Stored in the browser, not the account.** The bag is saved in the visitor's own browser (local
  storage). It works without signing in, but it **does not follow the shopper across devices or
  browsers**, and clearing browser data empties it. It is intentionally different from favorites,
  which are saved to the account.
- **Signing out empties it.** Items added while signed out stay when the shopper signs in. Once a
  signed-in shopper signs out — or a different account signs in on the same browser — the bag is
  emptied, so the next person on a shared computer does not see it.
- **Up to 50 items**, newest first. Adding beyond 50 drops the oldest item. A listing can be in the
  bag only once (this is a one-item marketplace).
- **Checkout is one item at a time.** There is no combined "cart" order — each Sharetribe
  transaction is for a single listing. "Checkout" on a bag item starts the normal buy flow for that
  one item (quantity 1). Shipping is quoted at checkout, so the bag shows a "Shipping calculated at
  checkout" note rather than a shipping total. The item stays in the bag after checkout starts (in
  case the purchase is abandoned); the shopper can remove it manually.
- **Removed or closed listings stop appearing** when the bag next loads its listings. A published
  listing with no stock may still appear. Adding it to the bag does not reserve it; availability is
  checked at checkout.
- **Nothing for the operator to manage.** Bags live in each visitor's browser; they do not appear in
  the Console and there is no admin screen for them.

### Customizing the wording

All bag text can be changed via **Console → Content → Translations** (see
[Section 16](#how-to-update-a-string-in-the-console)).

> **Watch the `{count, plural, …}` parts.** Two strings (`BagPopup.titleCount` and
> `AVBagItemCard.checkout`) use a plural placeholder that adapts to the number of items. Keep the
> `{count, plural, one {…} other {…}}` structure and the `#` intact — only change the words around
> them — or the count will stop displaying correctly.

| Area                | Key                          | English default                                                  | Spanish default                                                                 | Operator note                                                             |
| ------------------- | ---------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Listing button      | `AddToBagButton.addToBag`    | `Add to bag`                                                     | `Agregar al carrito`                                                            | Button on the listing when the item is not in the bag.                    |
| Listing button      | `AddToBagButton.inBag`       | `In your bag`                                                    | `En tu carrito`                                                                 | Same button once the item has been added.                                 |
| Top bar             | `BagLink.label`              | `Shopping bag`                                                   | `Bolsa de compras`                                                              | Tooltip / screen-reader label for the top-bar bag icon.                   |
| Mobile menu         | `TopbarMobileMenu.bagLink`   | `My bag`                                                         | `Mi carrito`                                                                    | Mobile menu link to the bag page.                                         |
| Bag dropdown        | `BagPopup.titleLabel`        | `Bag`                                                            | `Carrito`                                                                       | Dropdown heading label; always shown in ALL CAPS.                         |
| Bag dropdown        | `BagPopup.titleCount`        | `({count, plural, one {# item} other {# items}})`                | `({count, plural, one {# producto} other {# productos}})`                       | Item count next to the heading (regular body font). Keep the plural part. |
| Bag dropdown        | `BagPopup.close`             | `Close`                                                          | `Cerrar`                                                                        | Close (×) button on the dropdown.                                         |
| Bag dropdown        | `BagPopup.goToBag`           | `Go to bag`                                                      | `Ir a la bolsa`                                                                 | Link from the dropdown to the full bag page.                              |
| Bag / dropdown item | `AVBagItemCard.items`        | `Item(s)`                                                        | `Producto(s)`                                                                   | Label in the per-item totals block.                                       |
| Bag / dropdown item | `AVBagItemCard.total`        | `Total`                                                          | `Total`                                                                         | Total label in the per-item totals block.                                 |
| Bag / dropdown item | `AVBagItemCard.shippingNote` | `Shipping calculated at checkout`                                | `Envío calculado al finalizar la compra`                                        | Note under the item total.                                                |
| Bag / dropdown item | `AVBagItemCard.checkout`     | `Checkout {count, plural, one {# item} other {# items}}`         | `Comprar {count, plural, one {# producto} other {# productos}}`                 | Per-item checkout button. Keep the plural part.                           |
| Bag / dropdown item | `BagPage.remove`             | `Remove`                                                         | `Eliminar`                                                                      | Remove link on each item (page and dropdown).                             |
| Bag page            | `BagPage.title`              | `My bag`                                                         | `Mi carrito`                                                                    | Browser tab / page title.                                                 |
| Bag page            | `BagPage.heading`            | `My bag`                                                         | `Mi carrito`                                                                    | Heading at the top of the page.                                           |
| Bag page            | `BagPage.empty`              | `Your bag is empty. Browse the catalog and add pieces you love.` | `Tu bolsa está vacía. Explora el catálogo y agrega las piezas que te encanten.` | Empty state.                                                              |
| Bag page            | `BagPage.fetchError`         | `Loading your bag failed. Please try again.`                     | `No se pudo cargar tu bolsa. Inténtalo de nuevo.`                               | Error state.                                                              |

---

## 14. Upload Chooser Page (`/create-type`)

When a signed-in seller clicks the **VENDE** button in the desktop top bar, they land on the upload
chooser page instead of going straight into the listing form. The page asks how they want to upload
their products and offers two cards:

| Card                       | Button           | Where it goes                                                                       |
| -------------------------- | ---------------- | ----------------------------------------------------------------------------------- |
| **Subir un Producto**      | `subir producto` | The normal one-at-a-time listing form (`/l/new`).                                   |
| **Subir varios Productos** | `subir varios`   | The bulk import tool (`/admin/bulk-import`) — see [Section 8](#8-bulk-import-tool). |

**There is nothing to configure** — the page is on by default. Notes:

- **Sign-in required.** The page (and both destinations) require a signed-in user; signed-out
  visitors are sent to the login page first.
- **Bulk import is open to every seller.** The "Subir varios" card links to the same bulk import
  tool described in [Section 8](#8-bulk-import-tool), with the usual per-account limits.
- **The mobile menu goes here too.** The "create listing" link in the mobile slide-out menu
  (`TopbarMobileMenu.newListingLink`) opens the same chooser page.
- The VENDE button label itself is the existing `TopbarDesktop.createListing` translation (see
  [Section 6](#6-navigation-bar-and-footer)).

### Customizing the wording

All text on the page can be changed via **Console → Content → Translations** (see
[Section 16](#how-to-update-a-string-in-the-console)).

| Area             | Key                          | English default                                                             | Spanish default                                                                             | Operator note                               |
| ---------------- | ---------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------- |
| Browser tab      | `CreateTypePage.title`       | `Upload your products \| Archivo Vintach`                                   | `Sube tus productos \| Archivo Vintach`                                                     | Browser tab / page title.                   |
| Page heading     | `CreateTypePage.heading`     | `Choose how you want to upload your products.`                              | `Elige cómo quieres subir tus productos`                                                    | Heading at the top of the page.             |
| Single-item card | `CreateTypePage.singleTitle` | `Upload one Product`                                                        | `Sube uno por uno`                                                                          | Title of the left card.                     |
| Single-item card | `CreateTypePage.singleText`  | `Ideal for uploading one garment or just a few at a time`                   | `Ideal para subir una prenda o pocos productos.`                                            | Description of the left card.               |
| Single-item card | `CreateTypePage.singleCta`   | `upload product`                                                            | `Subir Producto`                                                                            | Blue button — goes to the listing form.     |
| Bulk-upload card | `CreateTypePage.bulkTitle`   | `Upload multiple Products`                                                  | `Sube Varios Productos`                                                                     | Title of the right card.                    |
| Bulk-upload card | `CreateTypePage.bulkText`    | `Upload several garments with a template. Ideal for big closets or stores.` | `Carga varios productos al tiempo con una plantilla. Ideal para closets grandes o tiendas.` | Description of the right card.              |
| Bulk-upload card | `CreateTypePage.bulkCta`     | `upload multiple`                                                           | `Subir Varios`                                                                              | Blue button — goes to the bulk import tool. |

---

## 15. My Purchases, My Sales and My Balance

Three account pages give buyers and sellers a history of their transactions. They are linked from
the profile dropdown, the mobile menu and the account sidebar, and need no configuration.

| Page                              | Shows                                                                                                                                                                                                |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mis Compras** (`/my-purchases`) | The signed-in user's orders as a buyer, newest first, each with its current status; opening one shows the order page.                                                                                |
| **Mis Ventas** (`/my-sales`)      | The user's sales as a seller, newest first; opening one shows the sale page (where the shipping label is managed).                                                                                   |
| **Mi Balance** (`/my-balance`)    | A seller summary — **Ganancias Totales**, **Pendiente** and **Canceladas**, for all time or this month — and the list of sales with gross and net amounts and status, filterable by status and date. |

My Balance is calculated from the seller's Archivo Vintach transactions; it is not read from Stripe,
so it does not show bank transfers or Stripe's own payout schedule. Once the cached totals are a
minute old, they refresh on the next page load, return visit, filter change or pagination change.
The transaction list refreshes on those page loads too. Leaving the page open does not refresh it
automatically.

### My Purchases, My Sales and My Balance wording

| Area            | Key                              | English default                                  | Spanish default                                                    | Operator note           |
| --------------- | -------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------ | ----------------------- |
| Purchases page  | `MyPurchasesPage.heading`        | `My Purchases`                                   | `Mis Compras`                                                      | Page heading.           |
| Purchases page  | `MyPurchasesPage.title`          | `My Purchases \| Archivo Vintach`                | `Mis Compras \| Archivo Vintach`                                   | Browser tab title.      |
| Purchases page  | `MyPurchasesPage.loadingError`   | `Failed to load purchases. Please try again.`    | `No se pudieron cargar las compras. Inténtalo de nuevo.`           | Error state.            |
| Purchases page  | `MyPurchasesPage.noResults`      | `You haven't made any purchases yet.`            | `Aún no has realizado ninguna compra.`                             | Empty state.            |
| Sales page      | `MySalesPage.heading`            | `My Sales`                                       | `Mis Ventas`                                                       | Page heading.           |
| Sales page      | `MySalesPage.title`              | `My Sales \| Archivo Vintach`                    | `Mis Ventas \| Archivo Vintach`                                    | Browser tab title.      |
| Sales page      | `MySalesPage.loadingError`       | `Failed to load sales. Please try again.`        | `No se pudieron cargar las ventas. Inténtalo de nuevo.`            | Error state.            |
| Sales page      | `MySalesPage.noResults`          | `You don't have any sales yet.`                  | `Aún no tienes ninguna venta.`                                     | Empty state.            |
| Balance page    | `MyBalancePage.heading`          | `My Balance`                                     | `Mi Balance`                                                       | Page heading.           |
| Balance page    | `MyBalancePage.title`            | `My Balance \| Archivo Vintach`                  | `Mi Balance \| Archivo Vintach`                                    | Browser tab title.      |
| Balance page    | `MyBalancePage.loadingError`     | `Failed to load balance data. Please try again.` | `No se pudieron cargar los datos del balance. Inténtalo de nuevo.` | Error state.            |
| Balance page    | `MyBalancePage.noResults`        | `No transactions found.`                         | `No se encontraron transacciones.`                                 | Empty state.            |
| Balance summary | `BalanceSummary.totalEarnings`   | `Total Earnings`                                 | `Ganancias Totales`                                                | Summary card heading.   |
| Balance summary | `BalanceSummary.pending`         | `Pending`                                        | `Pendiente`                                                        | Summary card heading.   |
| Balance summary | `BalanceSummary.cancelled`       | `Cancelled`                                      | `Canceladas`                                                       | Summary card heading.   |
| Balance summary | `BalanceSummary.tabAllTime`      | `All Time`                                       | `Todo el tiempo`                                                   | Time-range tab label.   |
| Balance summary | `BalanceSummary.tabCurrentMonth` | `This Month`                                     | `Este mes`                                                         | Time-range tab label.   |
| Payout row      | `PayoutItem.gross`               | `Gross`                                          | `Bruto`                                                            | Column header.          |
| Payout row      | `PayoutItem.net`                 | `Net`                                            | `Neto`                                                             | Column header.          |
| Payout row      | `PayoutItem.statusCompleted`     | `Completed`                                      | `Completada`                                                       | Status badge text.      |
| Payout row      | `PayoutItem.statusPending`       | `Pending`                                        | `Pendiente`                                                        | Status badge text.      |
| Payout row      | `PayoutItem.statusCancelled`     | `Cancelled`                                      | `Cancelada`                                                        | Status badge text.      |
| Filters         | `TransactionFilters.status`      | `Status`                                         | `Estado`                                                           | Filter label.           |
| Filters         | `TransactionFilters.dateFrom`    | `From`                                           | `Desde`                                                            | Date range start label. |
| Filters         | `TransactionFilters.dateTo`      | `To`                                             | `Hasta`                                                            | Date range end label.   |
| Filters         | `TransactionFilters.clearAll`    | `Clear filters`                                  | `Limpiar filtros`                                                  | Clear button.           |
| Filters         | `TransactionFilters.all`         | `All`                                            | `Todos`                                                            | Status option.          |
| Filters         | `TransactionFilters.completed`   | `Completed`                                      | `Completadas`                                                      | Status option.          |
| Filters         | `TransactionFilters.pending`     | `Pending`                                        | `Pendientes`                                                       | Status option.          |
| Filters         | `TransactionFilters.cancelled`   | `Cancelled`                                      | `Canceladas`                                                       | Status option.          |

---

## 16. Text and Translations

Almost every word on the site — labels, buttons, messages, popups and per-section button text — is a
translation key you can change in Console without a deploy. This section explains how to edit them
and lists the keys that are not documented with their feature. Text comes from:

- **App translation files** (`en_av.json` / `es_av.json`) — the baseline defaults shipped with the
  code. Updated by the development team.
- **Sharetribe Console → Content → Translations** — operator overrides. Console values take
  precedence over the app files.
- **Paste-ready Spanish reference**
  ([`reference/marketplace-texts-es.json`](reference/marketplace-texts-es.json)) — the audited union
  of the current Test Console text and all used Spanish defaults from `es_av.json` and `es.json`.
  Use this file when replacing the complete Spanish marketplace-text JSON in Console.

The runtime order is **Console → `es_av.json` → `en.json`**. `es.json` is retained as an upstream
translation source but is not loaded by this marketplace, so a key missing from both Console and
`es_av.json` falls back to English.

### How to update a string in the Console

1. Go to **Console → Content → Translations**.
2. Use the search box to find the key you want (e.g. `AVWelcomePopup.vendedor.title`).
3. If the key already exists, click it and edit the value in the text field, then save.
4. If the key does not appear yet (common for per-section dynamic keys like
   `AVHero2.my-section.mobileBackgroundUrl`), click **Add translation**, enter the key exactly as
   shown in the tables below, type the value, and save.

Changes take effect on the next page load. Most keys below have defaults in `en_av.json` and
`es_av.json`, so removing a Console override restores the shipped value. Only explicitly optional
dynamic keys—such as per-instance `AVHero2` buttons, mobile backgrounds, and `AVVideo` URLs—use a
missing or blank value to hide that optional element. Do not blank a standard key to hide its UI.

> **One language:** The marketplace has a single locale, Spanish (`es`, set in Console's
> localization), so each key has one value to edit. `en_av.json` is never shown to users; it only
> keeps the AV keys in step with `es_av.json` (`yarn av-translation-check`).

### Where each area's text is documented

Feature sections list their own keys next to the explanation of the feature. Use this index to find
the right table; the remaining tables follow below.

| Area                                                                                                            | Keys start with                                                                                                                         | Table                                                        |
| --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Welcome popup, store-seller wording                                                                             | `AVWelcomePopup.`, `…Tienda`                                                                                                            | [Section 9](#welcome-popup-shown-after-first-registration)   |
| Listing form: size, color and brand pickers, photos, pricing, listing page                                      | `ListingField.`, `Field…`, `EditListingDetailsPanel.`, `EditListingPricing…`, `EarningsEstimator.`, `ListingPage.`, `AVListingDetails.` | [Section 10](#listing-field-controls)                        |
| Checkout delivery options, address form, seller origin, saved address, shipping label                           | `AVShippingSelector.`, `ShippingDetails.mx`, `ShippingOrigin…`, `MyAddressesPage.`, `AVShippingLabel.`                                  | [Section 11](#customizing-the-checkout-and-shipping-wording) |
| Favorites                                                                                                       | `FavoriteButton.`, `FavoritesPage.`                                                                                                     | [Section 12](#12-favorites-wish-list)                        |
| Shopping bag                                                                                                    | `AddToBagButton.`, `BagLink.`, `BagPopup.`, `AVBagItemCard.`, `BagPage.`                                                                | [Section 13](#13-shopping-bag)                               |
| Upload chooser page                                                                                             | `CreateTypePage.`                                                                                                                       | [Section 14](#14-upload-chooser-page-create-type)            |
| My Purchases / My Sales / My Balance                                                                            | `MyPurchasesPage.`, `MySalesPage.`, `MyBalancePage.`, `BalanceSummary.`, `PayoutItem.`, `TransactionFilters.`                           | [Section 15](#my-purchases-my-sales-and-my-balance-wording)  |
| Search filters, navigation, page sections and blocks, newsletter, bulk import, sign-up consent, system messages | various                                                                                                                                 | Below in this section                                        |

### Email texts

The emails Sharetribe sends — email verification, password reset, new message, and every order email
(payment, shipping reminders on days 3 and 5, the buyer's confirmation reminder, the pickup notice,
disputes) — are edited in **Console → Content → Email texts**, not in Translations. The paste-ready
Spanish set, including the keys the custom order process needs, is
[`reference/email-texts-es.json`](reference/email-texts-es.json) (explained in
[`reference/email-texts-es.md`](reference/email-texts-es.md)).

The seller welcome email and the marketing campaigns are sent by Brevo instead and are edited as
Brevo templates ([Brevo Spanish templates](integrations/brevo-templates-es.md)); see
[Email and Brevo settings](#email-and-brevo) for which system sends what.

### Search filters

| Area         | Key                             | English default | Spanish default  | Operator note                                |
| ------------ | ------------------------------- | --------------- | ---------------- | -------------------------------------------- |
| Brand filter | `BrandFilter.searchPlaceholder` | `Search brand…` | `Buscar marca…`  | Placeholder inside the brand search input.   |
| Brand filter | `BrandFilter.noResults`         | `No results`    | `Sin resultados` | Shown when the brand search matches nothing. |
| Size filter  | `SearchPage.groupedSizesLabel`  | `Size`          | `Talla`          | Sidebar grouped size filter label.           |

### Navigation

| Area                     | Key                                                   | English default       | Spanish default        | Operator note                                                                                                                                           |
| ------------------------ | ----------------------------------------------------- | --------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Topbar highlighted link  | `Topbar.custom.leftOne`                               | `Hot list`            | `Lo Nuevo`             | Label for the single highlighted link in the top bar.                                                                                                   |
| Topbar highlighted link  | `Topbar.custom.leftOneHref`                           | `?meta_tags=hot-list` | `?meta_tags=mas-nuevo` | Search query for the highlighted link ([details](#highlighted-link-and-console-links)); the Test Console still overrides it with `?pub_tags=mas-nuevo`. |
| Topbar menu 1 label      | `Topbar.custom.menuOne`                               | `Shop`                | `Ropa`                 | First dropdown menu label.                                                                                                                              |
| Topbar menu 2 label      | `Topbar.custom.menuTwo`                               | `Explore`             | `Accesorios`           | Second dropdown menu label.                                                                                                                             |
| Topbar menu 3 label      | `Topbar.custom.menuThree`                             | `Brands`              | `Diseño Local`         | Third dropdown menu label.                                                                                                                              |
| Desktop VENDE button     | `TopbarDesktop.createListing`                         | `Post a new listing`  | `VENDE` (Console)      | Button that opens the upload chooser. Upstream key; the Spanish text is set in Console.                                                                 |
| Mobile menu              | `TopbarMobileMenu.newListingLink`                     | `Post a new listing`  | `VENDE` (Console)      | Mobile menu link to the upload chooser.                                                                                                                 |
| Desktop favorites icon   | `TopbarDesktop.favoritesLink`                         | `Favorites`           | `Favoritos`            | Heart icon tooltip in the top bar (also the profile menu).                                                                                              |
| Mobile menu              | `TopbarMobileMenu.favoritesLink`                      | `Favorites`           | `Favoritos`            | Mobile menu link to the favorites page.                                                                                                                 |
| Account sidebar tab      | `UserNav.favorites`                                   | `Favorites`           | `Favoritos`            | Tab label in the account navigation sidebar.                                                                                                            |
| Desktop bag icon         | `BagLink.label`                                       | `Shopping bag`        | `Bolsa de compras`     | Tooltip / label for the top-bar bag icon.                                                                                                               |
| Mobile menu              | `TopbarMobileMenu.bagLink`                            | `My bag`              | `Mi carrito`           | Mobile menu link to the bag page.                                                                                                                       |
| Desktop profile menu     | `TopbarDesktop.myPurchasesLink`                       | `My Purchases`        | `Mis Compras`          | Profile dropdown link to the purchases page.                                                                                                            |
| Desktop profile menu     | `TopbarDesktop.mySalesLink`                           | `My Sales`            | `Mis Ventas`           | Profile dropdown link to the sales page.                                                                                                                |
| Desktop profile menu     | `TopbarDesktop.myBalanceLink`                         | `My Balance`          | `Mi Balance`           | Profile dropdown link to the balance page.                                                                                                              |
| Mobile menu              | `TopbarMobileMenu.myPurchasesLink`                    | `My Purchases`        | `Mis Compras`          | Mobile menu link to the purchases page.                                                                                                                 |
| Mobile menu              | `TopbarMobileMenu.mySalesLink`                        | `My Sales`            | `Mis Ventas`           | Mobile menu link to the sales page.                                                                                                                     |
| Mobile menu              | `TopbarMobileMenu.myBalanceLink`                      | `My Balance`          | `Mi Balance`           | Mobile menu link to the balance page.                                                                                                                   |
| Account sidebar tab      | `UserNav.myPurchases`                                 | `My Purchases`        | `Mis Compras`          | Tab label in the account navigation sidebar.                                                                                                            |
| Account sidebar tab      | `UserNav.mySales`                                     | `My Sales`            | `Mis Ventas`           | Tab label in the account navigation sidebar.                                                                                                            |
| Account sidebar tab      | `UserNav.myBalance`                                   | `My Balance`          | `Mi Balance`           | Tab label in the account navigation sidebar.                                                                                                            |
| Account settings sidebar | `LayoutWrapperAccountSettingsSideNav.profileTabTitle` | `Profile`             | `Perfil`               | Label for the Profile tab in the account settings sidebar.                                                                                              |

### Landing and PageBuilder sections

| Area                | Key / pattern                        | English default               | Spanish default                                        | Operator note                                                                        |
| ------------------- | ------------------------------------ | ----------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| AV carousels        | `AVCarousel.previous`                | `Previous`                    | `Anterior`                                             | Previous arrow label for listing, category, tag, and user carousels.                 |
| AV carousels        | `AVCarousel.next`                    | `Next`                        | `Siguiente`                                            | Next arrow label.                                                                    |
| Multi-instance hero | `AVHero2.<name>.cta1Text`            | Empty                         | Empty                                                  | `<name>` is the suffix after `av-hero2-`; e.g. `AVHero2.shop.cta1Text`.              |
| Multi-instance hero | `AVHero2.<name>.cta1Link`            | `/s`                          | `/s`                                                   | Link used when `cta1Text` is set.                                                    |
| Multi-instance hero | `AVHero2.<name>.cta1Style`           | Empty (→ `primary`)           | Empty                                                  | Style tokens such as `primary`, `secondary`, `blue`, `roundedFull`.                  |
| Multi-instance hero | `AVHero2.<name>.cta2Text`            | Empty                         | Empty                                                  | Optional second CTA text.                                                            |
| Multi-instance hero | `AVHero2.<name>.cta2Link`            | `/s`                          | `/s`                                                   | Link used when `cta2Text` is set.                                                    |
| Multi-instance hero | `AVHero2.<name>.cta2Style`           | Empty (→ `secondary`)         | Empty                                                  | Optional second CTA style tokens.                                                    |
| Multi-instance hero | `AVHero2.<name>.mobileBackgroundUrl` | Empty                         | Empty                                                  | Optional mobile-specific background image URL.                                       |
| Clickable hero      | `AVHero2.<name>.bgLink`              | Empty                         | Empty                                                  | Makes the entire hero section a link.                                                |
| Video section       | `AVVideo.<name>.videoUrl`            | Empty                         | Empty                                                  | `<name>` is the suffix after `av-video-`; direct video file URL (MP4) for `avVideo`. |
| Instagram grid      | `SectionInstaGrid.dialogLabel`       | `Instagram post`              | `Publicación de Instagram`                             | Modal dialog accessible label.                                                       |
| Instagram grid      | `SectionInstaGrid.closePost`         | `Close post`                  | `Cerrar publicación`                                   | Modal close button label.                                                            |
| Instagram grid      | `SectionInstaGrid.viewPost`          | `View Instagram post {index}` | `Ver publicación de Instagram {index}`                 | Grid cell button label. `{index}` is 1-based.                                        |
| Instagram feed      | `InstagramFeed.dialogLabel`          | `Instagram post`              | `Publicación de Instagram`                             | Modal dialog label for the Instagram feed block.                                     |
| Instagram feed      | `InstagramFeed.closePost`            | `Close post`                  | `Cerrar publicación`                                   | Modal close button label.                                                            |
| Instagram feed      | `InstagramFeed.viewPost`             | `View Instagram post {index}` | `Ver publicación de Instagram {index}`                 | Grid cell button label. `{index}` is 1-based.                                        |
| Instagram feed      | `InstagramFeed.mediaAlt`             | `Instagram post`              | `Publicación de Instagram`                             | Fallback image alt text when caption is missing.                                     |
| Instagram feed      | `InstagramFeed.mute`                 | `Mute`                        | `Silenciar`                                            | Video mute button aria label.                                                        |
| Instagram feed      | `InstagramFeed.unmute`               | `Unmute`                      | `Activar sonido`                                       | Video unmute button aria label.                                                      |
| Instagram feed      | `InstagramFeed.pause`                | `Pause`                       | `Pausar`                                               | Video pause button aria label.                                                       |
| Instagram feed      | `InstagramFeed.play`                 | `Play`                        | `Reproducir`                                           | Video play button aria label.                                                        |
| Footer              | `Footer.belowSlogan`                 | Empty                         | Address and opening hours (see Console/reference JSON) | Optional extra text displayed below the footer slogan.                               |

### PageBuilder block key patterns

| Area               | Key / pattern                               | English default             | Spanish default                       | Operator note                                                                 |
| ------------------ | ------------------------------------------- | --------------------------- | ------------------------------------- | ----------------------------------------------------------------------------- |
| Two-buttons block  | `TwoButtons.<blockId>.titleEyebrow`         | Empty                       | Empty                                 | Optional eyebrow above the block title.                                       |
| Two-buttons block  | `TwoButtons.<blockId>.cta1Text`             | —                           | —                                     | First CTA text.                                                               |
| Two-buttons block  | `TwoButtons.<blockId>.cta1Link`             | —                           | —                                     | First CTA link.                                                               |
| Two-buttons block  | `TwoButtons.<blockId>.cta1Style`            | Empty                       | Empty                                 | Optional style tokens.                                                        |
| Two-buttons block  | `TwoButtons.<blockId>.cta2Text`             | —                           | —                                     | Second CTA text.                                                              |
| Two-buttons block  | `TwoButtons.<blockId>.cta2Link`             | —                           | —                                     | Second CTA link.                                                              |
| Two-buttons block  | `TwoButtons.<blockId>.cta2Style`            | Empty                       | Empty                                 | Optional style tokens.                                                        |
| Photo slider block | `PhotoSlider.<blockId>.image_1` … `image_4` | Empty                       | Empty                                 | Image URLs for `photoSlider ::` blocks. Set at least one; blanks are skipped. |
| Photo slider block | `AVPhotoSlider.pause`                       | `Pause the photo slideshow` | `Pausar la presentación de fotos`     | Label read out for the slider's pause button. Not shown on screen.            |
| Photo slider block | `AVPhotoSlider.play`                        | `Play the photo slideshow`  | `Reproducir la presentación de fotos` | Same button once the slideshow is paused.                                     |

### Newsletter form

| Key                               | English default                                                                                                                                 | Spanish default                                                                                                                                                                                        | Operator note                     |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------- |
| `NewsletterForm.emailPlaceholder` | `Your Email`                                                                                                                                    | `Tu Email`                                                                                                                                                                                             | Email input placeholder.          |
| `NewsletterForm.disclaimerText`   | `By entering your email, you agree to receive promotional emails from Archivo Vintach per our Privacy Policy. You may unsubscribe at any time.` | `Al introducir tu correo electrónico, aceptas recibir correos electrónicos promocionales de Archivo Vintach de acuerdo con nuestra Política de Privacidad. Puedes darte de baja en cualquier momento.` | Disclaimer below the email field. |
| `NewsletterForm.successMessage`   | `You're subscribed! Thanks for joining our newsletter.`                                                                                         | `¡Gracias! Revisa tu bandeja de entrada.`                                                                                                                                                              | Shown after successful signup.    |
| `NewsletterForm.errorMessage`     | `Subscription failed. Try again later.`                                                                                                         | `Error en la suscripción. Inténtalo más tarde.`                                                                                                                                                        | Server error state.               |
| `NewsletterForm.invalidEmail`     | `Please enter a valid email.`                                                                                                                   | `Introduce un email válido.`                                                                                                                                                                           | Client-side validation message.   |
| `NewsletterForm.networkError`     | `Network error. Try again.`                                                                                                                     | `Error de red. Inténtalo de nuevo.`                                                                                                                                                                    | Network failure state.            |

### Bulk import page

These keys are used by the bulk-import page at `/admin/bulk-import`
([Section 8](#8-bulk-import-tool)).

| Key                                     | English default                                                   | Spanish default                                                   | Operator note                                                             |
| --------------------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `BulkImportPage.title`                  | `Bulk Import \| Archivo Vintach`                                  | `Importación Masiva \| Archivo Vintach`                           | Browser tab title.                                                        |
| `BulkImportPage.simpleHeading`          | `Upload multiple products`                                        | `Sube varios productos`                                           | Page heading.                                                             |
| `BulkImportPage.simpleDescription`      | `Upload your inventory in 3 steps.`                               | `Carga tu inventario en 3 pasos.`                                 | Page subtitle.                                                            |
| `BulkImportPage.simpleStep1Title`       | `Open the template`                                               | `Abre la plantilla`                                               | Step 1 title.                                                             |
| `BulkImportPage.simpleStep1Text`        | `Create a copy to get started.`                                   | `Crea una copia para empezar.`                                    | Step 1 help.                                                              |
| `BulkImportPage.simpleTemplateCta`      | `Open template`                                                   | `Abrir plantilla`                                                 | Opens the shared Google Drive template in a new tab.                      |
| `BulkImportPage.simpleStep2Title`       | `Complete and download`                                           | `Completa y descarga`                                             | Step 2 title.                                                             |
| `BulkImportPage.simpleStep2Text`        | `Add your products and download the template when you're done.`   | `Agrega tus productos y descarga la plantilla cuando termines.`   | Step 2 help.                                                              |
| `BulkImportPage.simpleStep3Title`       | `Upload your template`                                            | `Sube tu plantilla`                                               | Step 3 title.                                                             |
| `BulkImportPage.simpleDropTitle`        | `Drag your CSV or ZIP file here`                                  | `Arrastra tu archivo CSV o ZIP aquí`                              | Drop-zone heading.                                                        |
| `BulkImportPage.simpleDropSubtitle`     | `or select it from your computer`                                 | `o selecciónalo desde tu computadora`                             | Drop-zone help.                                                           |
| `BulkImportPage.simpleSelectFile`       | `Select file`                                                     | `Seleccionar archivo`                                             | File-picker button.                                                       |
| `BulkImportPage.simpleFileHelp`         | `CSV (max. 5 MB) or ZIP with photos (max. 20 MB)`                 | `CSV (máx. 5 MB) o ZIP con fotos (máx. 20 MB)`                    | Matches the enforced bare-CSV and standard-tier ZIP limits.               |
| `BulkImportPage.simpleCsvLabel`         | `CSV or ZIP file`                                                 | `Archivo CSV o ZIP`                                               | Accessible file-input label.                                              |
| `BulkImportPage.simpleErrorNoCsv`       | `Please select a .csv or .zip file.`                              | `Por favor, selecciona un archivo .csv o .zip.`                   | Wrong file type.                                                          |
| `BulkImportPage.helpTitle`              | `Need help?`                                                      | `¿Necesitas ayuda?`                                               | Help bar heading.                                                         |
| `BulkImportPage.simpleWhatsappCta`      | `Message us on WhatsApp`                                          | `Escríbenos por WhatsApp`                                         | Support link (WhatsApp).                                                  |
| `BulkImportPage.zipSelected`            | `Selected: {name}`                                                | `Seleccionado: {name}`                                            | Shown after a file is selected.                                           |
| `BulkImportPage.uploading`              | `Uploading files...`                                              | `Subiendo archivos...`                                            | Status while uploading.                                                   |
| `BulkImportPage.processing`             | `Processing...`                                                   | `Procesando...`                                                   | Status while the server is working.                                       |
| `BulkImportPage.progress`               | `{processed} of {total} processed ({percent}%)`                   | `{processed} de {total} procesados ({percent}%)`                  | Progress text.                                                            |
| `BulkImportPage.completed`              | `Import completed`                                                | `Importación completada`                                          | Final status heading.                                                     |
| `BulkImportPage.succeeded`              | `{count} succeeded`                                               | `{count} exitosos`                                                | Success count.                                                            |
| `BulkImportPage.failed`                 | `{count} failed`                                                  | `{count} fallidos`                                                | Failure count.                                                            |
| `BulkImportPage.existing`               | `{count} already imported (skipped)`                              | `{count} ya importados (omitidos)`                                | Rows skipped because they were already imported.                          |
| `BulkImportPage.viewListings`           | `View your listings`                                              | `Ver tus anuncios`                                                | Shown when every row imported; opens /listings.                           |
| `BulkImportPage.newImport`              | `New Import`                                                      | `Nueva Importación`                                               | Button to start another import.                                           |
| `BulkImportPage.errorsTitle`            | `Errors`                                                          | `Errores`                                                         | Errors table heading.                                                     |
| `BulkImportPage.errorsCapped`           | `Some errors were omitted — only the first 200 are shown.`        | `Algunos errores fueron omitidos — solo se muestran los primero…` | Shown when there are more than 200 errors.                                |
| `BulkImportPage.tableRow`               | `Row`                                                             | `Fila`                                                            | Errors table column.                                                      |
| `BulkImportPage.tableTitle`             | `Title`                                                           | `Título`                                                          | Errors table column.                                                      |
| `BulkImportPage.tableError`             | `Error`                                                           | `Error`                                                           | Errors table column.                                                      |
| `BulkImportPage.errorJobUnavailable`    | `This import is no longer available — it may have expired or th…` | `Esta importación ya no está disponible: pudo haber expirado o…`  | The import expired or the server restarted.                               |
| `BulkImportPage.errorStatusUnavailable` | `We couldn't check the import status. It may still be processin…` | `No pudimos verificar el estado de la importación. Puede seguir…` | Progress could not be checked.                                            |
| `BulkImportPage.rowError.*`             | —                                                                 | —                                                                 | Per-row error messages (12 keys); meanings in [8.7](#87-troubleshooting). |
| `EditListingWizard.bulkImportLink`      | `Bulk import`                                                     | `Subir Varios`                                                    | Blue bulk-import button on the new-listing form (`/l/new`).               |
| `ManageListingsPage.bulkImport`         | `Carga Masiva`                                                    | `Subir Varios`                                                    | Blue bulk-import button on Manage listings.                               |

The codebase also keeps an older, unreachable version of this page. Its keys have no effect on the
live page: `errorNoZip`, `heading`, `description`, `downloadTemplate`, `stepsTitle`,
`dropzoneTitle`, `dropzoneSubtitle`, `selectZip`, `dividerOr`, `noFileSelected`, `zipLabel`,
`reviewNotice`, `startImport`, `zipHelp`, `exampleZipTitle`, `exampleZipText`, `whatsappContact`
(all prefixed `BulkImportPage.`).

### Sign-up and email preferences (marketing consent)

The sign-up forms and **Account → Contact details** carry the newsletter/marketing opt-in. This is
legal consent copy: get approval before changing its meaning
([19.2](#192-content-and-configuration-releases)), and keep the "unsubscribe at any time" promise.
Consent belongs to the email address it was given for ([19.8](#198-notification-operations)).

| Area             | Key                                                    | Spanish default (shortened)                                                 | Operator note                                                   |
| ---------------- | ------------------------------------------------------ | --------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Sign-up          | `SignupForm.marketingConsentLabel`                     | `Quiero recibir novedades, recomendaciones personalizadas y recordatorios…` | Opt-in checkbox on the email sign-up form. Unticked by default. |
| Sign-up (social) | `ConfirmSignupForm.marketingConsentLabel`              | Same text                                                                   | Same checkbox on the Google/Facebook sign-up confirmation step. |
| Contact details  | `ContactDetailsForm.marketingPreferenceTitle`          | `Preferencias de correo`                                                    | Heading of the preference in account settings.                  |
| Contact details  | `ContactDetailsForm.marketingConsentLabel`             | Same text                                                                   | The checkbox in account settings.                               |
| Contact details  | `ContactDetailsForm.emailChangeConsentReset`           | `El consentimiento está asociado a tu correo actual…`                       | Explains that changing the email turns the preference off.      |
| Contact details  | `ContactDetailsForm.genericMarketingPreferenceFailure` | `No pudimos actualizar tu preferencia de correo…`                           | Shown when saving the preference fails.                         |

### Other system text

| Area               | Key                                               | Spanish default (shortened)                                       | Operator note                                                                                |
| ------------------ | ------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Maintenance page   | `MaintenanceMode.title`, `.info`, `.howToProceed` | `Modo de mantenimiento` / `El marketplace no está completamente…` | Shown only when the site cannot load its Console configuration. Escalate if visitors see it. |
| Contact form block | `BlockBrevoForm.title`                            | `Formulario de contacto`                                          | Screen-reader title of the embedded Brevo form (`av-contact-form`).                          |
| Payment methods    | `PaymentMethodsForm.missingStripeKey`             | `Algo salió mal. Actualiza la página…`                            | Shown when the site's Stripe key is missing — a configuration problem, escalate.             |
| Payout details     | `StripeConnectAccountForm.submitButtonText`       | `Guardar datos`                                                   | Save button of the seller payout form.                                                       |

The Spanish overlay also gives Spanish wording to a handful of screen-reader labels (image
reordering, gallery arrows, inbox search). They are read aloud, never shown, and rarely need
changes.

---

## 17. Data Fields the App Stores

Besides the listing and user fields you create in Console, the app saves its own values on listings,
users and transactions. You will see them in Console when you open a record (under public data,
protected data, private data or metadata). This section explains what each one means so you can read
a record during support — and which ones must not be edited by hand.

**Visibility of each kind of data.** **Public data** can be read by anyone. **Protected data** is
shared only with the other party of a transaction (for example, the buyer's address with the
seller). **Private data** is visible only to the user. **Metadata** can be set only by the operator
and the server, but can still be read through the API.

### On listings

| Field                                                                                    | Kind     | Set by                         | Meaning                                                                                                                | Edit by hand?                                      |
| ---------------------------------------------------------------------------------------- | -------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `categoryLevel1`, `categoryLevel2`, `categoryLevel3`                                     | Public   | Seller / bulk import           | The listing's category path ([Section 2](#2-listing-categories))                                                       | Only with valid IDs, all levels                    |
| `color`, `all_sizes`, `brand`, `genero`, `estado`, `estilo`, `temporada`                 | Public   | Seller / bulk import           | Listing field values — option **keys** ([Section 3](#3-listing-fields))                                                | Only with valid keys                               |
| `tags`                                                                                   | Metadata | Operator                       | Curation tags such as `hot-list` ([3.8](#38-tags-curation-field))                                                      | Yes — that is how tags are set                     |
| `originalPrice`                                                                          | Public   | Seller (Persona) / bulk import | Struck-through "was" price, as amount in centavos and currency ([8.4](#extended-data-columns-pub_-prefix))             | No — use the listing form; CSV sets it on creation |
| `avPackageSize`                                                                          | Public   | Seller / operator              | `S`, `M`, `L` or `especial` ([Package sizes](#package-sizes))                                                          | Yes, for `especial` or to correct a size           |
| `avPackageSizeLocked`                                                                    | Public   | Operator                       | `true` stops the seller changing the package size                                                                      | Yes                                                |
| `avPlaceholderImage`, `avPlaceholderImageId`                                             | Public   | Bulk import                    | The listing still has the placeholder photo; cleared automatically when real photos replace it ([8.4](#image-columns)) | No                                                 |
| `imageSlots`                                                                             | Public   | Older photo step               | Captions for a four-slot photo layout; not written by the current `av-listing` form                                    | No                                                 |
| `listingType`, `transactionProcessAlias`, `unitType`, `shippingEnabled`, `pickupEnabled` | Public   | The app                        | Standard Sharetribe settings that tie the listing to its type and order process                                        | **No** — engineering only                          |
| `avBulkImport`                                                                           | Metadata | Bulk import                    | Fingerprint of the CSV row that created the listing, used to skip rows already imported                                | **No** — duplicate protection depends on it        |

### On users

| Field                    | Kind      | Set by                                | Meaning                                                                                              | Edit by hand?                                                                |
| ------------------------ | --------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `userType`               | Public    | Signup                                | `vendedor` (Persona) or `vendedor-tienda` (Tienda) ([Section 9](#user-types))                        | Ask the development team first                                               |
| `tipoTienda`             | Public    | The store                             | Store-type tags ([Store-type tags](#store-type-tags))                                                | Yes                                                                          |
| `onboardingCompleted`    | Public    | The welcome popup                     | `true` once the seller closed the welcome popup; remove it to show the popup again                   | Yes, to re-show the popup                                                    |
| `localDesign`            | Metadata  | Operator                              | `true` puts a Tienda in the Diseño Local menu ([Section 6](#dropdown-3--diseño-local-automatic))     | Yes                                                                          |
| `avCommissionPercentage` | Metadata  | Operator                              | The seller's negotiated commission percentage ([19.6](#196-commission-rate-changes))                 | Yes                                                                          |
| `shippingOrigin`         | Protected | Seller, at `/account/shipping-origin` | The address shipments are quoted and picked up from ([Section 11](#11-checkout-shipping-and-labels)) | No — ask the seller to update it                                             |
| `shippingAddress`        | Protected | Buyer, at `/account/my-addresses`     | The saved delivery address that pre-fills checkout                                                   | No                                                                           |
| `marketingConsent`       | Protected | Signup / contact details              | The user's current newsletter opt-in. The authoritative consent record is kept on the server         | **No** — never opt someone in by hand ([19.8](#198-notification-operations)) |
| `favoriteListingIds`     | Private   | The shopper                           | Their favorites, newest first, up to 100 ([Section 12](#12-favorites-wish-list))                     | No                                                                           |

### On transactions

| Field                    | Kind      | Set by | Meaning                                                                                                                      |
| ------------------------ | --------- | ------ | ---------------------------------------------------------------------------------------------------------------------------- |
| `avShipping` (metadata)  | Metadata  | Server | The authoritative shipping record: the option the buyer chose (Express or Estándar), the carrier rate, and the price charged |
| `avShipping` (protected) | Protected | Server | An informational copy of the same; older transactions only have this one                                                     |
| `avLabel`                | Metadata  | Server | The label: `purchased` with tracking number, carrier and PDF link, or `failed` with the error                                |

None of the transaction fields should be edited by hand: label purchase and support decisions rely
on them ([19.5](#195-transaction-and-refund-support), [19.7](#197-shipping-and-label-support)).

### Stored outside Sharetribe

- **Shopping bag** — in each visitor's browser only ([Section 13](#13-shopping-bag)).
- **Consent records, notification queue, label-purchase claims, tracking events and the Instagram
  token** — in the app's own PostgreSQL database, managed by the development team.

---

## 18. Application Settings

These settings are server environment variables, not Console options. The development team sets them
in **Heroku** (Live) and **Render** (Test); `.env-template` in the repository lists them all. This
section explains in plain language what each one does, so you know what a behaviour depends on and
whom to ask.

- Names starting with **`REACT_APP_`** are compiled into the website itself and are **public**:
  changing one requires a rebuild, and they must never hold a secret.
- All other settings are **server-only**; a change takes effect after a restart. Many are secrets
  (keys, tokens, passwords). Never paste their values into this guide, a ticket, a screenshot or a
  chat ([19.1](#191-access-and-environment-safety)).

### Marketplace identity

| Setting                                                | What it controls                                                                                                            |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- |
| **Marketplace name** (`REACT_APP_MARKETPLACE_NAME`)    | The name shown in the browser tab and emails.                                                                               |
| **Marketplace URL** (`REACT_APP_MARKETPLACE_ROOT_URL`) | The site's full web address, without a trailing slash; used in links and emails. The domain itself is attached by the host. |
| **Environment** (`REACT_APP_ENV`)                      | `production` on every deployed site.                                                                                        |
| **Default country** (`REACT_APP_AV_DEFAULT_COUNTRY`)   | Country preselected in the Stripe payment and payout forms. Default `MX`.                                                   |
| **Price format** (`REACT_APP_AV_PRICE_FORMAT_LOCALE`)  | Number format of price inputs. Default `en-US` (`$1,325.00`), to match how prices are displayed.                            |

### Browser and home-screen icons

The approved Archivo Vintach icon set is shipped with the application. It supplies browser-tab and
bookmark icons, the iPhone/iPad home-screen icon, and Android/web-app icons. The web-app manifest
uses Archivo blue (`#0f26e4`) for its theme and background, and opens the marketplace home page.

These icons are maintained in code under `public/static/icons/`; uploading another favicon or app
icon in Console does not replace this approved set. Other Console branding, including logos and
sharing images, remains editable as usual. Ask the development team to replace the shipped assets
when the approved artwork changes. Browsers and search engines may continue showing cached icons
until they refresh them.

### Sharetribe connection

| Setting                                                                                                             | What it controls                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Marketplace API Client ID** (`REACT_APP_SHARETRIBE_SDK_CLIENT_ID`)                                                | Identifies the site to Sharetribe and decides which marketplace (Test or Live) it shows. Found in Console → Build → Applications.                                                 |
| **Marketplace API Client Secret** (`SHARETRIBE_SDK_CLIENT_SECRET`)                                                  | Server-side secret paired with that application, used for the server-side checkout steps (pricing and payment). Keep it in the deployment secret store.                           |
| **Integration API Client ID / Secret** (`SHARETRIBE_INTEGRATION_CLIENT_ID`, `SHARETRIBE_INTEGRATION_CLIENT_SECRET`) | Operator-level server access, found in Console → Build → Integrations. Needed by bulk import, notifications, shipping quotes and labels, and the Diseño Local menu. Keep private. |

### Payments

| Setting                                                         | What it controls                                                                                                                                                                                      |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Stripe Publishable Key** (`REACT_APP_STRIPE_PUBLISHABLE_KEY`) | Connects the browser to the matching Stripe account. Obtain `pk_test_…` or `pk_live_…` from Stripe Dashboard; Sharetribe Console → Build → Payments holds the matching secret/platform configuration. |

### Commission and seller earnings estimator

| Setting                                                                                 | What it controls                                                                                                                                                                                                                                                                                                                                 |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Provider commission percentage** (`REACT_APP_PROVIDER_COMMISSION_PERCENTAGE`)         | The marketplace fee percentage charged to sellers. The real value is read from Console (Build → Transactions, 22 % in Test and Live); this setting is only the fallback if Console cannot be read (code default 22 %). A seller with a **Comisión (%)** value ([19.6](#196-commission-rate-changes)) sees and pays their own percentage instead. |
| **Provider fixed fee** (`REACT_APP_PROVIDER_COMMISSION_FIXED_FEE`)                      | Fixed fee in centavos charged to the seller on every sale, on top of the percentage. Set by the dev team, not in Console: 1500 (= MXN \$15.00) on Heroku. The same value drives both the estimate and the fee actually charged, so changing it needs a rebuild.                                                                                  |
| **Stripe fee** (`REACT_APP_STRIPE_FEE_PERCENTAGE`, `REACT_APP_STRIPE_FEE_FIXED_AMOUNT`) | Not shown to Archivo Vintach sellers. The `av-listing` pricing step shows only the commission and fixed fee, because the platform pays Stripe out of its commission. These values (default 2.9 % + 30 centavos) reach only the booking-style pricing form, which no listing type uses.                                                           |

Sellers see an estimate of their net earnings while setting a price
([Section 10](#earnings-estimator)). The percentage actually charged comes from Console → Build →
Transactions; the fixed fee comes from the setting above. To change either, including a temporary
rate, follow [19.6](#196-commission-rate-changes).

**Minimum listing price.** Console → Build → Transactions → Minimum transaction size must leave room
for the provider fixed fee: at 22 % plus \$15.00 that is at least \$19.24, and Archivo Vintach uses
**\$20.00** in both Test and Live. The listing form and bulk import both refuse prices below it. If
the minimum is ever set too low, a sale still completes, but the fixed fee is reduced to whatever is
left after the percentage (down to zero) and the server logs `Provider fixed fee clamped`. Recheck
the minimum whenever either fee changes: the current \$20.00 minimum supports the \$15.00 fixed fee
with a percentage up to 25 %.

### Bulk import

The bulk import tool has no access password or default-author setting — any signed-in user imports
for their own account. The only access-related setting is the admin list.

| Setting                                                 | What it controls                                                                                                                                                                                                                      |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Admin emails** (`BULK_IMPORT_OPERATOR_EMAILS`)        | A comma-separated list of emails treated as bulk-import **admins**. Admins may add a `user_id` column to import on behalf of other sellers, and get the larger size/rate limits. Optional — leave empty if no one needs admin powers. |
| **Listing Type** (`BULK_IMPORT_LISTING_TYPE`)           | The listing type all imported listings use. The deployment template configures `av-listing`; if omitted, the server fallback is `product-selling`. It must match a published Console listing type.                                    |
| **Transaction alias** (`BULK_IMPORT_TRANSACTION_ALIAS`) | The hosted process alias assigned to imported listings. Configured/default: `default-purchase/release-1`; it must exist in the selected Sharetribe environment.                                                                       |
| **Unit type** (`BULK_IMPORT_UNIT_TYPE`)                 | Unit type assigned to imported listings. Configured/default: `item`; it must match the selected listing type/process.                                                                                                                 |

### Email and Brevo

**Which system sends which email.** Sharetribe sends everything tied to an account or an order:
email verification, password reset, new messages, and every order email, including the shipping
reminders and the pickup notice. Their text is in Console → Content → Email texts
([Email texts](#email-texts)). Brevo sends what happens outside an order: the seller welcome email
(with the PDF guide) and the marketing campaigns below, which need consent. The
[Brevo guide](integrations/brevo.md) has the full rules.

| Campaign                 | Sent when                                                                                     |
| ------------------------ | --------------------------------------------------------------------------------------------- |
| Seller welcome           | Right after a Persona or Tienda signs up (not consent-gated; transactional onboarding)        |
| Viewed listing (A/B)     | 24 hours after a signed-in shopper spent 10 seconds on a listing they did not favorite or buy |
| Abandoned checkout       | 30 minutes after a started payment expired                                                    |
| Matching listings (A/B)  | The morning after new listings match what the shopper viewed or favorited in the last 90 days |
| Signup without listing   | 24 hours after a seller signed up without publishing                                          |
| Listing without activity | 72 hours after a listing was published with no views, favorites, inquiries or sales           |

Promotional campaigns are sent only to people who opted in, and at most two per person every seven
days.

| Setting                                                                                                                                                                                                                                              | What it controls                                                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Notification poller** (`AV_NOTIFICATIONS_ENABLED`)                                                                                                                                                                                                 | Master switch for event-driven emails. When `true`, every channel switch below must also be set explicitly and readiness must pass.                                                                                           |
| **Seller welcome email** (`AV_WELCOME_EMAIL_NOTIFICATIONS_ENABLED`)                                                                                                                                                                                  | Enables the Brevo seller-welcome send when the poller is enabled and its template/sender configuration is complete.                                                                                                           |
| **Lifecycle campaigns** (`AV_BREVO_CAMPAIGNS_ENABLED`)                                                                                                                                                                                               | Enables the campaigns above. Keep `false` until the templates, consent flow, and Live data have passed the release smoke test.                                                                                                |
| **Brevo API Key** (`BREVO_API_KEY`)                                                                                                                                                                                                                  | Connects to the Brevo account for the newsletter form and enabled email sends. Keep private.                                                                                                                                  |
| **Brevo List ID** (`BREVO_LIST_ID`)                                                                                                                                                                                                                  | The newsletter list subscribers are added to when they use the newsletter signup form; also required by enabled lifecycle campaigns.                                                                                          |
| **Sender email / name** (`BREVO_SENDER_EMAIL`, `BREVO_SENDER_NAME`)                                                                                                                                                                                  | The verified "from" address and display name (e.g. `Archivo Vintach`). Keep them identical to the Sharetribe Live sender so both systems look like one sender.                                                                |
| **Template IDs** (`BREVO_TEMPLATE_SELLER_WELCOME`, `BREVO_TEMPLATE_VIEWED_LISTING_A`/`_B`, `BREVO_TEMPLATE_ABANDONED_CHECKOUT`, `BREVO_TEMPLATE_MATCHING_LISTINGS_A`/`_B`, `BREVO_TEMPLATE_SIGNUP_NO_LISTING`, `BREVO_TEMPLATE_LISTING_NO_ACTIVITY`) | The Brevo template used for each email. Each is required when its email is enabled. The templates are written in Brevo ([Spanish templates](integrations/brevo-templates-es.md)).                                             |
| **Brevo webhook secret** (`BREVO_WEBHOOK_SECRET`)                                                                                                                                                                                                    | Lets Brevo report bounces, complaints and unsubscribes back to the marketplace (`/api/brevo/webhook`, secret in the `x-av-brevo-webhook-secret` header, never in the URL).                                                    |
| **Consent attributes** (`BREVO_CONSENT_ATTRIBUTES_ENABLED`)                                                                                                                                                                                          | `true` also copies each contact's consent evidence into Brevo contact attributes (after those attributes are created in Brevo). Default `false`.                                                                              |
| **Notification database** (`DATABASE_URL`, deployment-managed secret)                                                                                                                                                                                | Durable poller cursor, leadership, send claims, consent records, and label-purchase claims. Migrations and readiness must be healthy before notifications or labels launch.                                                   |
| **Readiness token** (`AV_NOTIFICATION_READINESS_TOKEN`)                                                                                                                                                                                              | Secret that lets engineering read the detailed readiness report ([19.8](#198-notification-operations)). Never put it in a URL.                                                                                                |
| **Tuning** (`AV_DATABASE_POOL_MAX`, `AV_EVENT_POLLER_MAX_PAGES_PER_POLL`, `AV_EVENT_POLLER_PAGE_DELAY_MS`, `AV_EVENT_POLLER_LAG_ALERT_MS`, `AV_NOTIFICATION_STALE_CLAIM_MINUTES`, `AV_SHIPPING_LABEL_STALE_CLAIM_MINUTES`)                           | Optional engineering limits: database connections, how fast the 5-minute event poller catches up, when a backlog alert fires, and how long an interrupted send or label purchase waits before it can be retried (15 minutes). |

### WhatsApp notifications

| Setting                                                    | What it controls                                                                                                         |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **WhatsApp enabled** (`AV_WHATSAPP_NOTIFICATIONS_ENABLED`) | Keep `false`. WhatsApp is code-level release-locked out of the first release; the flag cannot override that lock.        |
| **WhatsApp Access Token** (`WHATSAPP_ACCESS_TOKEN`)        | Permanent Meta system-user token for server-side sends. Keep private.                                                    |
| **WhatsApp Phone Number ID** (`WHATSAPP_PHONE_NUMBER_ID`)  | Numeric ID of the registered WhatsApp sender number.                                                                     |
| **Admin Phone** (`WHATSAPP_ADMIN_PHONE`)                   | Consenting operator destination for admin alerts, stored as canonical E.164 (`+` plus country code and national number). |

The sender implementation is retained for a future release, but event sends and operator retries are
blocked and signup does not collect the WhatsApp phone field. Existing contact/shipping phone fields
and the bulk-import WhatsApp support link are separate and remain available. See the
[WhatsApp guide](integrations/whatsapp.md) and [pending blockers](pending/notifications.md) before a
reviewed code change removes the release lock.

### Shipping (eShip)

Buyer shipping prices are quoted live from eShip at checkout. Shipping labels are enabled as a
capability, but purchase is **manual by default**: after payment, the seller clicks **Generar
guía**. Automatic purchase happens only when the label capability and `ESHIP_LABEL_AUTOBUY=true` are
both enabled.

| Setting                                                      | What it controls                                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **eShip API Key** (`ESHIP_API_KEY`)                          | Connects to the eShip carrier account used to quote shipping and buy labels. Without it, buyers see _Contactar a AV_ instead of priced options. Keep private.                                                                                                                                                  |
| **eShip Base URL** (`ESHIP_BASE_URL`)                        | Which eShip environment to use — the test/QA carrier system or the live one. Set by the dev team per environment.                                                                                                                                                                                              |
| **Shipping markup** (`ESHIP_MARKUP_PCT`)                     | The margin buffer added on top of the raw carrier cost to get the buyer's shipping price, rounded up to the next peso. Default: 18%; Live runs with 0 (the commission includes the margin).                                                                                                                    |
| **Label capability** (`AV_SHIPPING_LABELS_ENABLED`)          | Enables label-purchase storage, readiness checks, the seller action, and the shared poller path. It does not turn on auto-buy by itself.                                                                                                                                                                       |
| **Auto-buy labels** (`ESHIP_LABEL_AUTOBUY`)                  | `true` plus enabled label capability = buy automatically after confirmed payment. Default/unset/`false` = seller buys with **Generar guía**. Keep off until cancellation/refund policy is approved.                                                                                                            |
| **Label retry operators** (`SHIPPING_LABEL_OPERATOR_EMAILS`) | Comma-separated support emails authorized to use the label API for any seller. There is no operator UI; cross-seller or unknown retries require the approved engineering procedure. Sellers retry their own labels in the sale UI.                                                                             |
| **Pickup email** (`AV_ESHIP_TRACKING_EMAILS_ENABLED`)        | Enables one native Sharetribe buyer email after the carrier reports `TRANSIT/picked_up`. Requires the new hosted purchase-process version, migration 009, and webhook setup.                                                                                                                                   |
| **eShip webhook secret** (`ESHIP_WEBHOOK_SECRET`)            | At least 32 random bytes shared between the server and the eShip dashboard, so the marketplace can tell a real carrier update from a forged one. In the eShip dashboard it is entered as the `X-AV-Webhook-Secret` header — never in the webhook URL (see below). Keep private and rotate both sides together. |
| **Debug: carrier errors** (`ESHIP_API_DEBUG`)                | `true` includes the carrier's error text in failed quote responses, for troubleshooting in Test. Leave off in Live.                                                                                                                                                                                            |
| **Debug: raw rates** (`ESHIP_WEB_DEBUG`)                     | `true` lists every raw carrier rate below the Express/Estándar options at checkout. Leave off in Live.                                                                                                                                                                                                         |

> The eShip carrier account is billed directly for every label, so **the marketplace (not the
> seller) pays the carrier**. Because of that, the buyer's shipping payment is kept by the
> marketplace to cover the label cost — it is **not** added to the seller's payout. (Provider
> commission is charged on the item price only, so it is unaffected.)
>
> A purchased-label cancellation/refund policy and final IVA treatment are still business/accounting
> decisions. Follow [pending work](pending/README.md) and do not improvise an automatic refund or
> carrier-cost adjustment.

**Where the pickup email comes from.** eShip notifies the marketplace when the carrier scans a
package. In the eShip dashboard (**Ver tus Webhooks**), the notification address is the marketplace
address followed by `/api/shipping/eship-webhook`, and the shared secret goes in the **Encabezados**
table as key `X-AV-Webhook-Secret` with the secret as its value. The secret must **not** go in the
URL: web hosts and error monitoring routinely record full URLs in their logs, so a secret in the URL
ends up stored in those logs, while a header does not. The marketplace rejects a secret sent after
`?secret=` in the URL. If a dashboard ever had the secret in its URL, ask the dev team to rotate it.
Treat the secret like a password. The dev team sets this up per environment; the test and production
marketplaces use different secrets.

### Instagram feed

| Setting                                        | What it controls                                                                                                                                                                                                                      |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Instagram token** (`INSTAGRAM_ACCESS_TOKEN`) | Long-lived Instagram token for the `av-insta-feed` block ([Block ID shorthands](#block-id-shorthands)). It is only the starting value: the server refreshes the token daily and keeps the working copy in its database. Keep private. |

If the landing page's Instagram feed disappears, the token has most likely expired: the block shows
nothing rather than an error. Ask the development team to re-mint it
([Instagram guide](integrations/instagram.md)).

### Sign-in, maps, analytics and monitoring

| Setting                                                                        | What it controls                                                                                             |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| **Facebook sign-in** (`REACT_APP_FACEBOOK_APP_ID`, `FACEBOOK_APP_SECRET`)      | Shows "continue with Facebook" on the sign-up and login pages when set.                                      |
| **Google sign-in** (`REACT_APP_GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`)      | Shows "continue with Google" when set.                                                                       |
| **Maps** (`REACT_APP_MAPBOX_ACCESS_TOKEN` or `REACT_APP_GOOGLE_MAPS_API_KEY`)  | Map and address search provider. Archivo Vintach listings have no location step, so maps are rarely visible. |
| **Analytics** (`REACT_APP_GOOGLE_ANALYTICS_ID`, `REACT_APP_PLAUSIBLE_DOMAINS`) | Google Analytics 4 measurement ID and/or Plausible domains. Unset = no analytics script.                     |
| **Error monitoring** (`REACT_APP_SENTRY_DSN`)                                  | Sends site errors to Sentry.                                                                                 |

### Security and search indexing

| Setting                                                                | What it controls                                                                                                                                               |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **HTTPS** (`REACT_APP_SHARETRIBE_USING_SSL`)                           | `true` on every deployed site: redirects HTTP to HTTPS and marks login cookies secure.                                                                         |
| **Proxy hops** (`SERVER_SHARETRIBE_TRUST_PROXY`)                       | `1` on Heroku, `3` on Render, so the server sees each visitor's real address (rate limits, consent records). Never `true`.                                     |
| **Content Security Policy** (`REACT_APP_CSP`)                          | `report` while testing, `block` in production.                                                                                                                 |
| **Hide from search engines** (`AV_NOINDEX`)                            | `true` on Render staging; unset on Heroku production (removed at the Live cutover). Any address other than the main site address is always hidden from search. |
| **Password protection** (`BASIC_AUTH_USERNAME`, `BASIC_AUTH_PASSWORD`) | When both are set, the whole site asks for this username and password first. For private staging only; unset on Live.                                          |

### Performance and debugging

| Setting                                                 | What it controls                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Console data cache** (`TTL`, `TTL_ASSETS_BY_VERSION`) | `TTL`: how many seconds the server keeps the current Console data (pages, translations, configuration) before reading it again — unset means no caching; when set, Console changes can take up to that long to appear. `TTL_ASSETS_BY_VERSION`: cache time for fixed, versioned copies (default one day; they never change). |
| **Debug** (`VERBOSE`, `PREVENT_DATA_LOADING_IN_SSR`)    | Engineering troubleshooting switches; unset in normal operation.                                                                                                                                                                                                                                                             |

---

## 19. Marketplace Operations

This section is the day-to-day runbook for the people responsible for the marketplace. Identify the
environment and record IDs first, then take the smallest reversible action that resolves the issue.

### 19.1 Access and Environment Safety

Archivo Vintach has separate Sharetribe **Test** and **Live** environments. Their users, listings,
transactions, API applications, Integration API credentials, Stripe modes, and operational data are
separate. Content and configuration may be copied between environments, but marketplace records are
not copied. Each environment has its own site:

| Environment | Site                                             | Use it for                                                        |
| ----------- | ------------------------------------------------ | ----------------------------------------------------------------- |
| **Test**    | `https://archivo-vintach.onrender.com/` (Render) | Trying changes, test accounts, Stripe test cards, eShip QA labels |
| **Live**    | `https://www.archivovintach.com` (Heroku)        | Real users, listings, payments, and labels only                   |

The Heroku app ran against Test before launch and was converted to Live on 2026-10-12, after its
Test database was backed up and erased. It is never switched back to Test. Never create test
accounts or test orders on the Live site.

Before any change:

1. Confirm the Console environment selector says **Test** or **Live** as intended.
2. Confirm the browser hostname belongs to the matching application deployment.
3. Record the user, listing, or transaction UUID instead of relying only on a display name.
4. For payment work, confirm Stripe is in the matching test/live mode.
5. For carrier work, confirm eShip is in QA for Test or production for Live.

Never paste API keys, access tokens, database URLs, webhook secrets, or customer protected data into
this guide, customer-visible support, screenshots, or chat. Store secrets only in the approved
deployment/provider secret stores.

Operator access is not one universal role:

- Sharetribe Console access controls marketplace administration.
- `BULK_IMPORT_OPERATOR_EMAILS` grants larger import limits and cross-seller `user_id` imports.
- `SHIPPING_LABEL_OPERATOR_EMAILS` permits label retries for another seller and reconciliation of an
  unknown carrier outcome.
- Brevo, Stripe, Meta, eShip, Heroku, and database access are separate provider permissions.

Review these grants periodically and remove access when a staff member no longer needs it.

### 19.2 Content and Configuration Releases

Use Test as the editing and approval environment whenever the change can be staged.

1. Record the requested change and the current Live behavior.
2. Make the change in **Test**. For page content, use the section-availability table in Section 4;
   for translations, preserve placeholders such as `{count}`, plural expressions, and links.
3. Preview the affected page at mobile and desktop widths.
4. Test every CTA, category filter, external URL, image crop, and empty state.
5. Have another operator compare the result with the request when the change affects pricing,
   payments, legal/consent copy, navigation, or the home page.
6. Copy or reproduce the approved change in **Live**, review the Console diff, and publish it.
7. Recheck the public production page in a signed-out window and, when relevant, as a buyer and a
   seller.
8. Record the date, operator, environment, affected page/asset/translation keys, and rollback value.

Do not edit transaction process aliases, unit types, payment settings, or payout behavior as a
routine content change. Those changes require engineering review, a matching hosted process, and a
full Test-environment transaction pass.

### 19.3 User Management

User types (Persona `vendedor`, Tienda `vendedor-tienda`), user fields and store-seller behaviour
are described in [Section 9](#9-users-sellers-and-stores).

For a user-support or moderation request:

1. Open **Console → Manage → Users** in the correct environment and locate the account by email or
   UUID.
2. Verify the display name, user type, email-verification state, and current account status.
3. For seller issues, also verify Stripe payout onboarding and the shipping-origin requirement.
4. For store-directory (Diseño Local menu) issues, follow
   [Dropdown 3 — Diseño Local](#dropdown-3--diseño-local-automatic): the user must be **Tienda**,
   have a useful display name, and have **Local Design** set to **Si**. For a negotiated commission
   rate, follow [Section 19.6](#196-commission-rate-changes): the seller's **Comisión (%)** field.
5. Use only the moderation/status actions exposed by the current Console. Do not change protected
   data or impersonate a user merely to make the UI look correct.
6. Record the UUID, reason, action, and operator. Avoid copying phone numbers or addresses unless
   they are essential to the case.

Changing an account's email does not automatically grant bulk-import or label-operator privileges;
those allowlists are deployment settings and need a controlled configuration change.

### 19.4 Listing Moderation

Open **Console → Manage → Listings** and check the following before featuring, reopening, or
investigating a listing:

- correct seller and listing state;
- title, description, price, stock, and required images;
- valid three-level category path where applicable;
- color, size, brand, condition, style, and gender values from the current application lists;
- delivery/package-size behavior and seller shipping origin; and
- tags such as `hot-list` only when the listing is intentionally curated.

The `color` and `all_sizes` option lists are owned by application configuration; Console options
cannot override them. For `brand`, Console options are merged with the code list and Console wins
for matching keys ([3.6](#36-marca-brand-field)). Operators can add brands and edit their labels;
changes to colors, sizes, or removal of a code-defined brand need development.

Use the current Console's close/unpublish/moderation action for a policy violation or unsafe
listing. Closed, deleted, draft, or otherwise unpublished listings do not belong in curated
sections. If a carousel still references one, remove the stale block UUID or tag rather than
republishing the listing to fill the slot.

For a bulk-import problem, keep the job summary and failing CSV row numbers, then use Section 8.
Re-uploading the **same, unchanged** file within 24 hours is safe — finished rows are skipped. Do
not re-upload an **edited** copy to "retry": a row whose content changed counts as a new listing and
creates a duplicate of the one already imported.

### 19.5 Transaction and Refund Support

For every payment, dispute, cancellation, delivery, or offer case, first open **Console → Manage →
Transactions** in the correct environment, find the transaction by UUID, and record:

- transaction UUID and environment;
- buyer, seller, and listing UUIDs;
- transaction process alias and last transition;
- Stripe payment/refund state; and
- `metadata.avShipping` (the authoritative shipping record; older transactions only have
  `protectedData.avShipping`) plus label state when shipping is involved.

Use only an operator transition that is valid in the active hosted process. A button being absent
usually means the current state does not permit that transition; do not simulate it by editing
transaction data. Local files under `ext/transaction-processes/` document expected processes but do
not change the deployed Sharetribe process by themselves.

When the buyer starts a dispute, the existing seller notification remains and the buyer also
receives an acknowledgement asking for evidence and a response within 24 hours. The 24-hour line is
informational only: there is no automatic 24-hour closure, refund, payout, reply parser, or
attachment ingestion. Confirm that replies with attachments reach the monitored Archivo Vintach
mailbox before enabling the new process in Live. The existing 60-day disputed-order cancellation
rule is unchanged.

For a cancellation or refund:

1. Confirm whether payment was only authorized, captured, transferred, or already refunded.
2. Confirm whether the label state is absent, purchased, processing, or unknown. A Sharetribe/Stripe
   refund does not automatically cancel the label or recover the carrier charge.
3. For a processing or unknown label outcome, stop. Check eShip before canceling or retrying because
   the carrier may already have accepted the purchase.
4. Use the supported Sharetribe operator cancellation transition. The current purchase process gives
   the buyer a full refund, including shipping, and creates no seller payout. Do not issue a partial
   Stripe Dashboard refund or invent a deduction from the seller payout.
5. Escalate any purchased label for manual reconciliation under the proposed policy in
   [pending eShip work](pending/eship.md). Until that policy is approved and tested, do not promise
   a label credit or decide who absorbs an unrecovered carrier charge.
6. Record the amount, currency, transition, Stripe reference, label outcome, cancellation cause, and
   approver.

Negotiation listings follow a different state machine from purchase listings. The current `offer`
mode begins with a customer quote request and a provider's first numeric offer; it is not a direct
buyer-bid shortcut. Do not change listing process aliases to resolve an individual support case.

### 19.6 Commission Rate Changes

Every sale pays the marketplace a seller commission of **22 % of the item price plus a fixed
\$15.00**, deducted from the seller's payout. The buyer never pays it: changing it changes what the
seller receives, not what the buyer is charged. Shipping is not part of it.

There are two ways to change it:

- **For one seller** (a negotiated rate): the **Comisión (%)** user field in Console. Only the
  percentage changes; the \$15.00 fixed fee is always charged, even at 0 %.
- **For every seller:** the marketplace percentage in Console, or the fixed fee (development team).

**Per-seller rate at a glance**

| Question                       | Answer                                                                                                     |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Where is it set?               | Console → **Manage → Users** → the seller → **Comisión (%)**, after the one-time setup below.              |
| What is entered?               | The percentage only, as a plain number from `0` to `25` (`15`, `12.5`). No `%` sign.                       |
| What does it replace?          | Only the 22 %. The \$15.00 fixed fee is always added on top, even at `0`.                                  |
| How is it removed?             | Empty the field and save. The seller goes back to 22 % + \$15.00.                                          |
| Does it expire?                | No. There is no end date; it stays until someone empties the field.                                        |
| When does it start?            | With the next payment submitted on any of that seller's listings. No restart or redeploy.                  |
| Does it change existing sales? | No. Every transaction keeps the commission it was created with.                                            |
| Who can change it?             | Only operators in Console. The seller cannot see or edit the field in their account.                       |
| What does the buyer see?       | Nothing different. The commission comes out of the seller's payout, never the buyer's total.               |
| How is it checked?             | The seller's earnings estimator, then the transaction breakdown and Console line items (see Verifying it). |

#### One-time setup: create the field

Do this once in **Test** and once in **Live** (fields are not copied between environments). Until
the field exists, every seller pays the marketplace rate. First check the field list: if
`avCommissionPercentage` already exists in that environment, skip to step 5 and only confirm its
settings.

1. Open **Console → Build → Users → User fields** and add a field.
2. **Field ID (key):** `avCommissionPercentage`, exactly. The application looks for this name; any
   other spelling is ignored.
3. **Label:** `Comisión (%)` (operators see it; sellers do not).
4. **Type:** Number. If Console offers a minimum and maximum, set `0` and `25`. If Number is not
   offered, Text also works, as long as the value is only digits (`15`, `12.5`).
5. **Who can edit:** the option that lets **only the marketplace operator** edit the value
   (Sharetribe calls this _metadata_). Never choose a user-editable or "private" option: the seller
   could then change their own rate.
6. **User types:** Persona and Tienda.
7. Leave **Show on profile** and **Show in sign-up** **off**. With Show on profile on, the rate is
   printed on the seller's public profile page.
8. Save and publish.

**Privacy.** Operator-only fields are still readable through Sharetribe's API by anyone who fetches
that seller. The site never shows the value, but a technically minded visitor could find it. This
was accepted when the feature was chosen; do not put anything else confidential in the field.

#### Set or clear a seller's rate

1. Check the Console environment selector (**Live** for real sellers).
2. Open **Manage → Users**, find the seller by email or user ID, and edit **Comisión (%)**:
   - a number from `0` to `25` = that seller's percentage (`15` means 15 % + \$15.00);
   - **empty** = the marketplace rate (22 % + \$15.00).
3. Save.
4. Check the seller's earnings estimator (see Verifying it) and fill in the change record (see
   Change record).

To end a negotiated rate, **empty the field** and save. Do not type `22` instead: it charges the
same today, but the seller would then stay on 22 % even if the marketplace percentage later changes.
There is no end date: a rate stays in force until someone clears it, so put a reminder with a named
owner in the change record if the agreement is temporary.

The rate belongs to the seller, not to a listing: it applies to every listing that seller owns,
including listings created before the change and purchases that start as an inquiry. It is read from
the seller who owns the listing at the moment the buyer pays.

**Values the field accepts.** Type the number only. Anything else is **ignored**: that seller pays
the marketplace rate, nothing fails at checkout, and the server logs a warning (see
Troubleshooting).

| Entered in Comisión (%)             | Result                                                                               |
| ----------------------------------- | ------------------------------------------------------------------------------------ |
| `15`                                | 15 % + \$15.00                                                                       |
| `12.5`                              | 12.5 % + \$15.00 (decimal point, not a comma)                                        |
| `0`                                 | No percentage; \$15.00 fixed fee only                                                |
| `25`                                | 25 % + \$15.00 (the maximum)                                                         |
| _(empty)_                           | Marketplace rate, 22 % + \$15.00                                                     |
| `0.15`                              | 0.15 % + \$15.00. Accepted, but it is **not** 15 %: never enter a rate as a fraction |
| `15%`, `12,5`, `-5`, `30`, `quince` | **Ignored** → 22 % + \$15.00 and a warning                                           |

The 25 % ceiling keeps the \$20.00 minimum listing price valid (see How the fee is calculated). A
mistyped value fails quietly, as the seller's 22 %, so always check the earnings estimator after a
change.

**Many sellers at once.** Console edits one seller at a time. For a long list, give the development
team the seller IDs and rates; they can set the same field in bulk through the Integration API. Do
not ask them to write it anywhere else: a value in any seller-editable data is ignored.

#### How the fee is calculated

For each sale (one listing per transaction):

- **Percentage:** the seller's percentage × the item price × quantity. Shipping is never included.
- **Fixed fee:** \$15.00, once per transaction, whatever the quantity or percentage.
- **Console minimum commission:** if Console → Build → Transactions ever sets a minimum commission
  amount, it applies only to sellers without a Comisión (%) value. A seller's own rate is never
  pushed up by it. It is \$0 today.
- **Seller receives:** item price × quantity − percentage − \$15.00. Stripe's processing fee is paid
  by the platform, so it is not taken from the seller as well. Amounts are rounded to the centavo.

What the seller receives, by price and percentage:

| Item price | 22 % (marketplace)      | 25 %                    | 15 %                    | 0 %                    |
| ---------- | ----------------------- | ----------------------- | ----------------------- | ---------------------- |
| \$20.00    | fee \$19.40 → \$0.60    | fee \$20.00 → \$0.00    | fee \$18.00 → \$2.00    | fee \$15.00 → \$5.00   |
| \$100.00   | fee \$37.00 → \$63.00   | fee \$40.00 → \$60.00   | fee \$30.00 → \$70.00   | fee \$15.00 → \$85.00  |
| \$500.00   | fee \$125.00 → \$375.00 | fee \$140.00 → \$360.00 | fee \$90.00 → \$410.00  | fee \$15.00 → \$485.00 |
| \$1,000.00 | fee \$235.00 → \$765.00 | fee \$265.00 → \$735.00 | fee \$165.00 → \$835.00 | fee \$15.00 → \$985.00 |

At 25 % a \$20.00 item leaves the seller nothing, which is why 25 % is the ceiling while the minimum
listing price is \$20.00. If a percentage and the fixed fee ever add up to more than the price, the
sale still completes: the fixed fee is reduced to what is left and the server logs
`Provider fixed fee clamped` (Section 18, "Minimum listing price").

#### Changing the rate for every seller

| Part                | Where it is changed                                                                                                    | Format                                                    | Who              |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ---------------- |
| Percentage (22 %)   | **Console → Build → Transactions**, provider (seller) commission                                                       | A plain number of percent: `22`, `15`, `0`. No `%` sign.  | Operator         |
| Fixed fee (\$15.00) | Deployment setting `REACT_APP_PROVIDER_COMMISSION_FIXED_FEE` ([Section 18](#commission-and-seller-earnings-estimator)) | Centavos, a whole number: `1500` = \$15.00, `0` = no fee. | Development team |

1. Make and check the change in **Test** first
   ([Section 19.2](#192-content-and-configuration-releases)). Record the current value, the new
   value, and the date it must be reverted.
2. In **Live**, open **Build → Transactions**, set the seller commission percentage, and publish.
3. Raising the percentage above 25 % also means raising the minimum transaction size on the same
   page (see "Minimum listing price" in [Section 18](#commission-and-seller-earnings-estimator)):
   the minimum must be at least \$15.00 ÷ (1 − percentage). The current \$20.00 covers any
   percentage up to 25 %. Lowering the percentage never needs a new minimum.

Sellers with a **Comisión (%)** value keep their own percentage when the marketplace percentage
changes; everyone else follows it. The fixed fee is not in Console: it is compiled into the site, so
the development team edits the setting on Heroku and **rebuilds and redeploys** the site.

There is no end date or scheduling here either. For a temporary marketplace-wide rate, put a
reminder with a named owner, and on the end date set the percentage back to **22** (and, if it was
changed, ask the development team to set the fixed fee back to **1500** and redeploy).

#### When it takes effect, and existing orders

- **New sales:** the commission is calculated by the server at the moment the buyer submits payment,
  and stored with that transaction. A saved Console change (seller field or marketplace percentage)
  applies to every payment submitted after it, with no restart. A fixed-fee change applies once the
  redeploy finishes.
- **A buyer already on the checkout page** when the rate changes gets the new rate if they submit
  afterwards. Their own total does not change, because the commission comes out of the seller's
  side.
- **Existing transactions are never recalculated.** Orders already paid, awaiting shipping,
  delivered, or awaiting payout keep the commission they were created with, both when a rate starts
  and when it ends. A refund or cancellation of an older order also uses that order's own amounts.
  There is no supported way to reprice a past transaction; do not edit transaction data or issue a
  manual Stripe adjustment to do it.

#### Verifying it

1. **Earnings estimator (what the seller sees).** Sign in as the seller (in **Test**, with a test
   account) and open the price step of the listing editor (a new listing, or **Edit** on an existing
   one), with a fresh page load. Under **Ganancias Estimadas** the fee line reads _Comisión del
   marketplace (22% + \$15.00)_, or the seller's own percentage, followed by **Tus ganancias**. For
   a \$500.00 price at 22 %: fee \$125.00 (\$110.00 + \$15.00), earnings \$375.00; at 15 %: fee
   \$90.00, earnings \$410.00; at 0 %: fee \$15.00, earnings \$485.00. A page loaded before the
   change still shows the old rate until it is reloaded. If it still shows 22 % after a reload, the
   field key or value is wrong (see Set or clear a seller's rate).
2. **In a transaction.** In **Test**, place a test purchase from that seller; in **Live**, check
   that seller's first real sale after the change. On the seller's side of the transaction page, the
   breakdown shows one combined **Tarifa de Archivo Vintach** line (percentage and fixed fee
   together) and the seller's total (**Ganarás**). That line should equal the item price × the
   seller's percentage + \$15.00. The buyer's breakdown does not show the seller commission.
3. **In Console.** Open the transaction in **Manage → Transactions**. Its line items list the
   percentage commission and the fixed fee separately (at 0 % only the fixed fee appears), so you
   can confirm both parts and the resulting payout. A transaction created before the change shows
   the old rate; that is expected.

An operator cannot preview another seller's estimator from their own account: the estimator always
uses the signed-in seller's rate. In Live, rely on the seller's own screenshot or on the first sale
instead of signing in to a real seller's account.

#### Troubleshooting

| Symptom                                                         | Likely cause                                                                                                                                                           | What to do                                                                                                                                                |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The estimator still shows 22 % after a reload.                  | The value is not accepted (`15%`, `12,5`, above 25; see the values table), the field ID is misspelled, it was set in the other environment, or on a different account. | Check the value and the environment. Then check the field in **Build → Users → User fields**: ID `avCommissionPercentage`, editable only by the operator. |
| The rate appears on the seller's public profile.                | **Show on profile** is on for the field.                                                                                                                               | Turn it off and publish. The value itself is unaffected.                                                                                                  |
| A sale was charged the old rate.                                | The buyer paid before the change was saved, or the order is older than the change.                                                                                     | Expected; past transactions are never recalculated (see When it takes effect). Do not adjust it by hand.                                                  |
| A seller asks what rate they pay.                               | Sellers cannot see the field.                                                                                                                                          | Point them to the earnings estimator in the listing editor, which shows their percentage + \$15.00.                                                       |
| Buyers get an error at checkout on every listing of one seller. | Rare: the server could not load the seller while pricing, so it stops rather than guess the rate. No sale is created at a wrong rate.                                  | Ask the buyer to retry. If it persists, escalate to development (Section 19.9) with the listing ID; the server log shows `Listing author unavailable`.    |

The development team can search the server logs (Heroku for Live, Render for Test) for
`[providerCommission] Ignoring invalid avCommissionPercentage for user <id>`, which names the seller
and the stored value whenever a sale is priced with an ignored value.

#### Change record

Record every per-seller or marketplace-wide change, in the same place as other operator actions
(Section 19.9):

| Item            | Example                                            |
| --------------- | -------------------------------------------------- |
| Environment     | Live                                               |
| Seller          | User ID and display name (or "all sellers")        |
| Old → new value | _(empty)_ → `15`                                   |
| Reason          | Negotiated store agreement                         |
| Approved by     | Name                                               |
| Changed by, on  | Name, 2026-11-01                                   |
| Review / end    | 2027-02-01, owner: name (or "open-ended")          |
| Verified        | Estimator checked; first sale's line items checked |

### 19.7 Shipping and Label Support

When checkout shows **Contactar AV** instead of a price, check in this order:

1. The listing is not explicitly `especial`.
2. The seller saved a complete address at `/account/shipping-origin`.
3. The buyer entered a complete Mexican destination address.
4. The listing's package size and category mapping are valid.
5. The deployment has the correct eShip base URL/key for its environment and the carrier is
   responding.

After payment, the normal launch posture is seller-triggered label purchase with **Generar guía**.
`AV_SHIPPING_LABELS_ENABLED=true` enables the capability; it does not auto-buy unless
`ESHIP_LABEL_AUTOBUY=true` is also set.

| Label state                                                                                            | Operator action                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Purchased / **Descargar guía**                                                                         | Verify tracking and PDF; do not buy another label.                                                                                                                                                                                                                                                                                                                                                                                   |
| Definitive failure / **Generar guía**                                                                  | The seller can retry in their sale UI. An allowlisted operator has API authorization only and must use the approved engineering procedure.                                                                                                                                                                                                                                                                                           |
| Processing                                                                                             | Wait for completion; do not send another purchase request.                                                                                                                                                                                                                                                                                                                                                                           |
| Unknown outcome                                                                                        | Check the eShip dashboard first. The carrier may have charged AV even though the app lost the response. After proving no label exists, an allowlisted operator uses the approved API/engineering procedure; there is no operator UI.                                                                                                                                                                                                 |
| `especial` / Contactar AV                                                                              | No automatic quote or label; follow the approved manual arrangement.                                                                                                                                                                                                                                                                                                                                                                 |
| Refused (no label control on a paid shipping order, or "No es posible generar la guía de este pedido") | The app only offers and buys a label when the transaction charged the buyer the recorded shipping price, so the sale page hides the control where the server would refuse it. A price mismatch, or an older transaction whose buyer opened a dispute, is refused on purpose; a pickup order never shows it. Do not buy a label manually in eShip; check the order's delivery method and price breakdown and escalate to engineering. |

For the pickup email, confirm the eShip dashboard webhook uses the correct environment URL and the
same secret as the deployment. The public `GET /api/notifications/readiness` probe reports only
overall health; engineering can inspect tracking rows by status through the bearer-protected
`GET /api/notifications/readiness/details` endpoint. Repeated `failed` rows need engineering review;
do not manually execute the internal eShip transitions because doing so sends the buyer email
without carrier verification.

Keep `ESHIP_LABEL_AUTOBUY=false` until the purchased-label cancellation/refund policy is approved.
For money-flow and IVA details, use the [eShip integration guide](integrations/eship.md).

### 19.8 Notification Operations

The production notification pipeline is healthy only when:

- `GET /api/notifications/readiness` returns HTTP `200` (the answer is cached for 10 seconds, so a
  fix can take that long to show);
- `GET /api/brevo/health` returns HTTP `200` for the enabled Brevo features;
- the PostgreSQL migrations are current;
- exactly one active process reports poller leadership; and
- logs do not show recurring `[notificationAlert]`, provider, or backlog errors.

Channel flags are explicit. WhatsApp notifications are code-level release-locked out of the first
release; keep `AV_WHATSAPP_NOTIFICATIONS_ENABLED=false`. Do not work around the lock by adding a
phone number or token. A later reviewed rollout must first complete the recipient, consent, and Meta
API version work in [pending notifications](pending/notifications.md).

For Brevo/newsletter cases:

- marketing membership requires affirmative consent; account creation alone is not newsletter
  consent;
- consent belongs to one email address: subscribing a second address in the footer does not opt in
  the account email, and a user whose email changes (by any route) starts opted out on the new
  address until they opt in again;
- withdrawals, hard bounces, complaints, blocks, and unsubscribes can suppress later marketing
  sends;
- never manually re-add or unsuppress a contact without a new authorized opt-in; and
- use provider event details and the first-party consent record when investigating a missing send.

Resending a failed email is an engineering command (`yarn notifications:retry`), run only after
checking Brevo. Campaign (marketing) emails are never resent as they were stored: the retry checks
again that the person still consents, still has that email address, has not had two campaign emails
this week, and that the listing or order still qualifies. If any check fails the retry is refused
with the reason and nothing is sent — that is expected, not an error. Seller welcome emails are
resent as stored.

When the public readiness endpoint returns `503`, record the environment and timestamp and escalate
it. Engineering can capture named missing/failed checks from the bearer-protected detailed endpoint.
Do not enable more channels until readiness is restored, and never put its token in a URL or log.

### 19.9 Incident Records and Escalation

For an incident, record enough evidence to reproduce it without exposing secrets:

- Test or Live, public URL, and timestamp with timezone;
- account role and relevant UUIDs;
- expected behavior, actual behavior, and exact visible error;
- transaction transition, HTTP status/error code, or import row number;
- screenshots with addresses, phones, payment data, tokens, and keys redacted; and
- reversible actions already taken.

Escalate immediately when an issue may create duplicate charges or labels, expose protected data,
misdirect notifications, alter payouts, block all checkout, or affect multiple Live users. Stop
retries while the external outcome is unknown.

Releases are tested on Render (Test) and then rebuilt on Heroku (Live): see the
[release guide](operations/release-guide.md). Never switch the production app to Test, whether for
support or for testing. After an operator-visible fix, update this canonical guide first, rebuild
the English shareable HTML, and synchronize every translated edition intended for distribution.
