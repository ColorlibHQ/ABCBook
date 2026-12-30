/**
 * Generates .github/social-preview.png — the image GitHub shows when this repo is
 * shared on social, in chat and in search previews.
 *
 * 1280x640 at deviceScaleFactor 1. Do not render at 2x: GitHub caps the upload at
 * 1MB and the extra pixels buy nothing at this display size.
 *
 * There is no API for uploading it. Settings -> General -> Social preview.
 *
 * Playwright is not a dependency of a Shopify theme, so point at an install elsewhere:
 *   PLAYWRIGHT_PATH="/path/to/node_modules/playwright/index.js" node .github/social-preview.mjs
 */

import { readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const pw = await import(process.env.PLAYWRIGHT_PATH || 'playwright');
const { chromium } = pw.chromium ? pw : pw.default;

const hero = readFileSync(join(here, 'screenshots/hero.jpg')).toString('base64');

// hero.jpg is 1440x900; the shelf of books in it runs from y 470 to y 795.
const html = `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,wght@0,500;1,500&family=Karla:wght@400;600&display=swap">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1280px; height: 640px; overflow: hidden; background: #e9eef6; color: #182142;
         font-family: Karla, sans-serif; }
  .shelf { position: absolute; inset: auto 0 0; height: 306px;
           background: url(data:image/jpeg;base64,${hero}) 0 -400px / 1280px auto no-repeat; }
  h1 { position: absolute; left: 30px; top: 50px; font: 500 150px/1 Newsreader, serif; letter-spacing: -.03em; }
  .side { position: absolute; left: 770px; top: 82px; width: 450px; font-size: 30px; line-height: 1.35; }
  .side b { display: block; font: italic 500 40px/1.1 Newsreader, serif; color: #cc1520; margin-bottom: 14px; }
</style>
<h1>ABC Book</h1>
<p class="side"><b>Free Shopify theme</b>For bookshops, publishers and&nbsp;authors</p>
<div class="shelf"></div>`;

const tmp = join(here, '.social-preview.tmp.html');
writeFileSync(tmp, html);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1280, height: 640 }, deviceScaleFactor: 1 });
await page.goto('file://' + tmp, { waitUntil: 'load' });
await page.evaluate(async () => { await document.fonts.ready; });
await page.waitForTimeout(500);
await page.screenshot({ path: join(here, 'social-preview.png') });
await browser.close();
unlinkSync(tmp);
console.log('wrote .github/social-preview.png (1280x640)');
