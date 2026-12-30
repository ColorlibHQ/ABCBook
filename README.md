<h1 align="center">ABC Book — free Shopify theme for bookshops</h1>

<p align="center">
  An open-source Shopify theme for bookshops, publishers and authors, rebuilt in 2026
  on Online Store 2.0 theme blocks.<br>
  No jQuery, no CSS framework, no third-party assets — one stylesheet and one ES module.
</p>

<p align="center">
  <a href="https://preview.colorlib.com/theme/abcbook-shopify/"><strong>Live preview</strong></a> ·
  <a href="https://downloads.colorlib.com/theme/abcbook-shopify-theme.zip"><strong>Download the theme</strong></a> ·
  <a href="https://colorlib.com/wp/themes/abc-book-free-shopify-bookstore-theme/"><strong>Theme page &amp; FAQ</strong></a>
</p>

<p align="center">
  <img alt="Shopify theme check: 0 offenses" src="https://img.shields.io/badge/theme%20check-0%20offenses-success">
  <img alt="Online Store 2.0" src="https://img.shields.io/badge/Online%20Store-2.0%20theme%20blocks-5A31F4">
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-none-success">
  <img alt="Theme size 120 KB" src="https://img.shields.io/badge/size-120%20KB-informational">
</p>

<p align="center">
  <img src=".github/screenshots/hero.jpg" alt="ABC Book free Shopify theme: homepage with book covers standing on a shelf">
</p>

## Preview

**[preview.colorlib.com/theme/abcbook-shopify](https://preview.colorlib.com/theme/abcbook-shopify/)**

The demo runs this repository's own Liquid, CSS and JavaScript in your browser, with a sample
bookshop standing in for Shopify. The cart, filters, sorting, search, gift cards and all three
styles work. Checkout, payments and customer accounts belong to Shopify, so the demo stops there.

| | |
|---|---|
| <img src=".github/screenshots/collection-page.jpg" width="420" alt="Collection page with book covers of different heights standing on shelves"> | <img src=".github/screenshots/product-page.jpg" width="420" alt="Product page with a book cover, format cards with prices and the author's name"> |
| **Collection page** — whole covers, author, formats and price | **Product page** — each format is a card with its own price |
| <img src=".github/screenshots/cart-drawer.jpg" width="420" alt="Cart drawer sliding in over the shop"> | <img src=".github/screenshots/look-inside.jpg" width="420" alt="Extract from a book, set like a printed page"> |
| **Cart drawer** — no page reload | **Look inside** — an extract, set like a page |
| <img src=".github/screenshots/style-reading-room.jpg" width="420" alt="Homepage in the Reading Room style, dark with warm light text"> | <img src=".github/screenshots/style-storytime.jpg" width="420" alt="Homepage in the Storytime style, bright with rounded lettering"> |
| **Reading Room** — a dark, quiet shop | **Storytime** — a bright children's bookshop |

<p align="center">
  <img src=".github/screenshots/mobile-view.jpg" width="270" alt="ABC Book Shopify theme on a phone">
  <br><b>Mobile</b> — a shelf you can swipe, drawer navigation, thumb-sized tap targets
</p>

<details>
<summary>The whole homepage</summary>
<br>
<img src=".github/screenshots/homepage-full.jpg" width="720" alt="Full-length screenshot of the ABC Book Shopify theme homepage">
</details>

The books, authors, publishers and covers in the demo are invented. Photos come from
[Unsplash](https://unsplash.com/) and are
[credited here](https://preview.colorlib.com/theme/abcbook-shopify/pages/credits). Neither the
covers nor the photos are part of the theme.

## What you get

- **Covers shown whole** — every cover keeps its own proportions and stands on a shelf, so a tall
  novel and a square picture book look right next to each other. A setting switches to cropped
  pictures for shops that sell more than books.
- **Three complete styles** — ABC Book (white, navy and red), Reading Room (dark) and Storytime
  (bright, rounded lettering). Each has four colour schemes you can apply per section.
- **Formats as cards** — hardcover, paperback, ebook and audiobook, each with its own price.
- **Book details** — ISBN, pages, publisher, publication date, language, size and reading age.
- **Look inside** — an extract that opens over the page, set like print.
- **Homepage sections for bookshops** — a shelf of new books, staff picks with a note from
  the bookseller, first lines, author feature, genre index, genre tabs and an events list that
  hides dates that have passed.
- **Search and genres always at hand** — a search field in the header, suggestions as you type,
  and a genre menu that shows covers.
- **Filterable catalogue** — author, format, price and anything else you set up in Shopify's
  free Search & Discovery app.
- **Gift cards** — recipient, message and delivery date, with a QR code on the card itself.
- **Local pickup and Shop Pay Installments**, shown when your store has them switched on.
- **Testimonials, video, questions and answers, newsletter** and more sections to add.
- **Multi-currency and multi-language** through Shopify Markets.

## Setting up books

The theme works without any of this. A product with only a title, a price and a cover looks
finished, and anything you leave empty is hidden.

### ISBN

Shopify has a standard metafield for ISBNs, and the theme uses it, so other apps and sales
channels can read the same value.

1. Go to **Settings → Metafields and metaobjects → Products** (and **Variants**) and add
   Shopify's standard definition called **ISBN** (`facts.isbn`).
2. Enter 10 or 13 digits. Hyphens are optional.

Each format of a book normally has its own ISBN, so put it on the variant. If the chosen variant
has none, the theme shows the product's ISBN.

### Everything else

Shopify has no standard definition for authors, publishers and the like. Add these yourself in
**Settings → Metafields and metaobjects → Products**, with exactly this namespace and key:

| Namespace and key | Type | Where it shows |
|---|---|---|
| `custom.author` | Single line text, one value or a list | Cards, product page, cart, search. Without it the theme shows the vendor. |
| `custom.author_bio` | Multi-line text or rich text | About the author block |
| `custom.author_photo` | File (image) | About the author block |
| `custom.publisher` | Single line text | Book details |
| `custom.pages` | Integer | Book details |
| `custom.published` | Date | Book details |
| `custom.language` | Single line text | Book details |
| `custom.size` | Single line text, for example `130 × 198 mm` | Book details |
| `custom.reading_age` | Single line text, for example `6 to 9` | Book details |
| `custom.extract` | Multi-line text | Look inside block. Its first paragraph can be shown in the First lines section. |

Star ratings come from `reviews.rating` and `reviews.rating_count`, which Shopify's standard
review metafields define and most review apps fill in. Without ratings, no stars are shown.

### Other things the demo uses

- **Formats** are an ordinary product option, named **Format** in the demo.
- **Genres** are collections. Add them to the main menu to get the genre row with covers.
- **Author and format filters** are switched on in Shopify's free **Search & Discovery** app,
  under **Filters**. The author filter is made from the `custom.author` metafield. Once it
  exists, turn on **Link to all books by the author** in the *Author and rating* block, and the
  name on a product page leads to the author's other books.
- **The back cover** is the second picture of a product. It shows when the pointer is over a card.

## What it is, technically

ABC Book 2.0 is a **theme-blocks theme** — the newest Shopify theme architecture, the same
generation as Shopify's Horizon themes. Merchants can add, remove, reorder and nest blocks
inside sections directly in the theme editor, including on the product page.

## Installing

Download [`abcbook-shopify-theme.zip`](https://downloads.colorlib.com/theme/abcbook-shopify-theme.zip)
and upload it in **Online Store → Themes → Add theme → Upload zip file**. Do not unzip it
first — Shopify expects the archive. Then click **Customize** to set your logo, colours and
menus, and **Publish** when you are happy.

To work on it locally:

```bash
npm install -g @shopify/cli
shopify theme dev --store your-store.myshopify.com   # live preview
shopify theme check                                  # lint (currently: 0 offenses)
shopify theme push                                   # upload
```

## Structure

```
assets/          base.css (design system), theme.js (custom elements)
blocks/          17 theme blocks — reusable and nestable across sections
config/          settings_schema.json, settings_data.json (3 styles, 4 colour schemes each)
layout/          theme.liquid, password.liquid
locales/         en.default.json (164 storefront strings)
                 en.default.schema.json (557 theme-editor strings)
sections/        39 sections + 2 section groups (header, footer)
snippets/        26 shared partials (book, product card, price, cart, facets, schema…)
templates/       13 JSON templates + gift_card.liquid
```

### Theme blocks

`blocks/` holds blocks merchants can place in any section that accepts `@theme`:

`title` `byline` `price` `variant-picker` `quantity` `buy-buttons` `inventory` `description`
`book-details` `look-inside` `about-author` `accordion` `heading` `text` `button` `image` `group`

`group` accepts child blocks, so layouts can be nested without code.

### JavaScript

One ES module, ~900 lines, all behaviour as custom elements that no-op when their
element is absent:

`quantity-input` `cart-drawer` `cart-page` `product-form` `product-info` `product-gallery`
`pickup-availability` `recipient-form` `product-recommendations` `predictive-search`
`announcement-rotator` `carousel-nav` `video-player` `facet-filters` `collection-tabs`

Filtering, cart updates and search results use the Section Rendering API, so Liquid
stays the single source of truth for markup.

### Performance notes

- One stylesheet and one module script (about 23 KB compressed together). Nothing is loaded
  from third parties; the only other script is Shopify's own storefront events library.
- All images use `image_tag` with `srcset`, `sizes`, explicit dimensions and lazy
  loading; the first covers on a page are loaded first.
- Spines, page edges and shelves are plain CSS, so they add no pictures to download.
- Drawers and the extract are native `<dialog>`, so focus trapping, `Esc` and inert
  backgrounds are free.
- Motion is disabled under `prefers-reduced-motion`.

### SEO and structured data

Book, Product, BlogPosting and BreadcrumbList JSON-LD, a clean heading order, canonical URLs,
Open Graph and Twitter card tags, and responsive images with alt text taken from your product
data. A product with an author is described as a book, with its publisher, page count,
publication date and ISBN when you have filled them in.

### Accessibility

Skip link, visible focus rings, labelled form inputs, `aria-current` navigation,
24px+ touch targets, genre tabs that work with the arrow keys, and alt text driven by
`image.alt` throughout.

## Upgrading from 1.x

Add 2.0 as a new theme next to the one your store uses now. Set your logo, menus, colours and
content in the editor, check it in the preview, then publish it. Settings from 1.x cannot be
carried over, because the sections are different.

The old login, register and order pages are gone because Shopify has deprecated them. Customers
sign in through Shopify's own customer accounts instead.

If you used the vendor as the author, nothing changes: the theme still shows it when a product
has no `custom.author`.

## Known gaps

- Only English ships. Both locale files are complete and fully keyed, so adding a
  language is a matter of translating `en.default.json` and `en.default.schema.json`.
- Not yet run on a live store. It is tested by rendering the theme's own Liquid files with
  sample products in a local preview, plus `shopify theme check`.

## Contributing

Issues and pull requests are welcome. Please run `shopify theme check` before opening a
PR; the theme is at zero offenses and should stay there.

## Licence

Free to use and modify on any number of Shopify stores, including client stores.
The one thing we ask is that you do not repackage and resell the theme itself.
