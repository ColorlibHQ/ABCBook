# Changelog

All notable changes to the ABC Book Shopify theme.

## 2.0.1 — 2026-12-31

### Fixed
- Unit prices read "$12.00 per 100 ml". The spaces around the amount were missing.
- Star ratings: the filled part is worked out in an order that cannot round a whole rating down to zero.

## 2.0.0 — 2026-12-30

### Read before updating
- **Customer accounts.** Shopify has deprecated legacy customer accounts, so this version no
  longer contains the old login, register, order and address pages. A store that still uses
  legacy accounts is moved to Shopify's current customer accounts when it publishes a theme
  without those pages. Customers then sign in with a code sent by email instead of a password.
- **New design.** Every page has a new layout, and settings from 1.x are not carried over. Add
  2.0 next to your live theme, set it up in the editor, then publish it.
- **Authors.** The author now comes from the `custom.author` metafield. Products without one still
  show their vendor, so a store set up for 1.x keeps its author names.

### Added
- Covers are shown whole, in their own proportions, with a spine and a page edge. They stand on a
  shelf in product grids, on the product page and in the cart.
- Sections: book shelf, staff picks, genre index, first lines, author feature, events, testimonials,
  video, questions and answers, and local pickup availability.
- Blocks for product pages: author and rating, book details (ISBN, pages, publisher, publication
  date, language, size, reading age), look inside, and about the author.
- Book details use Shopify's standard ISBN metafield, for each format or for the whole book.
- Formats are shown as cards, each with its own price, and as a line under the author in grids.
- Search field in the header, and a genre menu that shows covers from the linked collection.
- Three complete styles, each with four colour schemes: ABC Book, Reading Room and Storytime.
- Search engines are told that a product is a book, with its author, publisher, pages and ISBN.
- Gift cards: send to someone else, with a message and a delivery date. The gift card page now
  has a QR code, a copy button and Apple Wallet.
- Shop Pay Installments on the product page and in the cart, for stores that have it.
- Quick add with formats: choose hardcover or paperback without opening the product.
- Parallax switch for the photo banner and image with text. It is plain CSS, and it stays still for
  visitors who ask their device for less motion.
- Minimum, maximum and step quantities on product pages and in the cart, where a product has them.
- Shopify's standard storefront events, so apps and assistants can follow and update the cart.

### Changed
- New typography and colours. Every text and button colour in the three styles meets WCAG AA.
- Filters are in a drawer on every screen size, show the number of matching products, and are
  announced to screen readers.
- Changing the format updates price, ISBN, stock, instalments and pickup without reloading the page.
- Genre tabs show a row of covers standing on one shelf.
- Breadcrumbs are above the page title. On product pages they can be switched off.

### Removed
- Legacy customer account templates and sections (see above).
- The photo banner at the top of inner pages, and the scrolling text section.
- The vendor block. The author and rating block replaces it.

## 1.0.1 — 2026-12-30

### Fixed
- The header was squashed to the left of the page with a blank band under it. Its section
  class had the same name as a layout class.
- The sticky header did not stay on screen while scrolling.
- Mega menus opened partly off the left edge of the screen.
- The category grid used its phone column count on desktop.
- Product page controls had no space between them.
- Product pages said "Taxes included" in every store. The note now follows the store's tax
  settings.
- Asking for more than is in stock failed silently in the cart. It now shows Shopify's
  message and restores the real quantity.
- After one filter was used on a collection page, sorting and further filters did
  nothing, and the tags for removing a filter did not appear.
- The search button sat outside its field on the search page.
- The password page showed the full store header, menu and cart.
- Two settings held values Shopify can reject on upload.

## [1.0.0] — 2026-09-18

First release. ABC Book ported from the Colorlib HTML template onto Shopify's
theme-blocks architecture, sharing its foundation with Furn and Fashe.

### Added

- 19 JSON templates, 40 sections, 14 blocks, 18 snippets.
- `star_color` theme setting, emitted as `--color-star`, so a rating's filled
  stars can differ from body text. Ratings carry weight when selling books in a
  way they do not when selling a sofa.
- Bookshop defaults: card image ratio `tall` (2:3), vendor shown as the author,
  rating shown, colour swatches off. Furn shipped all of these the other way.

### Changed from the shared foundation

Three fixes made while building the HTML edition. Furn and Fashe carry all three
and should take them:

- `.rating__stars` reads `--color-star`, defaulting to `--color-text` so a theme
  that never sets it renders exactly as before.
- Headings and outline buttons inside an unboxed `.banner__content` now follow
  `--color-banner-text` instead of `--color-heading` and
  `--color-outline-button`. Those are chosen to sit on the scheme's background,
  not on a photograph, so a navy heading on a dark hero was unreadable. Furn only
  escaped it because its hero is boxed.

### Notes

- `shopify theme check`: 98 files, 0 offenses.
- No framework, no jQuery, no CDN dependency, no build step.
- `assets/base.css` is the canonical copy of the shared design system; the HTML
  edition syncs from this file and verifies its tokens against
  `config/settings_data.json`.
