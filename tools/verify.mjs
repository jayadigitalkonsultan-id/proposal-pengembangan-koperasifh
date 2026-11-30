import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
// Dependensi pemeriksaan dipinjam read-only; proposal tidak memerlukannya saat dibuka.
const reference = 'C:/laragon/www/proposal-pengembangansistem-corexa';
const { chromium } = await import(pathToFileURL(`${reference}/node_modules/playwright/index.mjs`));
const { PDFDocument } = await import(pathToFileURL(`${reference}/node_modules/pdf-lib/es/index.js`).href).catch(() => import(pathToFileURL(`${reference}/node_modules/pdf-lib/cjs/index.js`).href));
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 1000 }, deviceScaleFactor: 1 });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(pathToFileURL(`${reference}/formal-proposal.html`).href);
  await page.locator('.sheet').first().screenshot({ path: 'artifacts/reference-cover.png' });
  await page.goto(pathToFileURL(path.resolve('formal-proposal.html')).href); await page.evaluate(() => document.fonts.ready);
  const inspect = () => page.evaluate(() => ({
    pages: [...document.querySelectorAll('.sheet')].map(s => { const c = s.querySelector('.sheet-content').getBoundingClientRect(), f = s.querySelector('footer').getBoundingClientRect(), r = s.getBoundingClientRect(); return { id: s.id, contentBottom: Math.round(c.bottom - r.top), footerTop: Math.round(f.top - r.top), overflow: c.bottom + 7 > f.top || f.bottom > r.bottom - 12 }; }),
    images: [...document.images].every(i => i.complete && i.naturalWidth > 0),
    badAnchors: [...document.querySelectorAll('a[href^="#"]')].filter(a => !document.getElementById(a.hash.slice(1))).map(a => a.hash),
    staleContent: /corexa|pancasila|\bujian\b|Rp15\.000\.000|60 hari|8 minggu/i.test(document.body.innerText)
  }));
  const screen = await inspect();
  await page.addStyleTag({ content: '.screen-tools{visibility:hidden}' });
  for (const id of ['cover', 'keunggulan-bunga', 'migrasi', 'biaya']) await page.locator(`#${id}`).screenshot({ path: `artifacts/${id}.png` });
  await page.addStyleTag({ content: '.screen-tools{visibility:visible}' });
  let printCalled = false; await page.exposeFunction('recordPrint', () => { printCalled = true; }); await page.evaluate(() => { window.print = () => window.recordPrint(); }); await page.locator('#print-button').click(); await page.waitForTimeout(100); assert(printCalled, 'Print button failed');
  await page.emulateMedia({ media: 'print' }); const print = await inspect();
  assert.equal(await page.locator('.screen-tools').isVisible(), false);
  await page.pdf({ path: 'Proposal-Koperasi-FH-JDK.pdf', printBackground: true, preferCSSPageSize: true, tagged: true });
  const pdf = await PDFDocument.load(await fs.readFile('Proposal-Koperasi-FH-JDK.pdf'));
  const pdfPages = pdf.getPages().map(p => ({ width: p.getWidth(), height: p.getHeight() }));
  await page.emulateMedia({ media: 'screen' }); await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(pathToFileURL(path.resolve('formal-proposal.html')).href); await page.screenshot({ path: 'artifacts/mobile-formal.png' });
  const mobileNoOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  const assets = await page.evaluate(() => [...document.querySelectorAll('[src],link[href],a[download]')].map(e => e.getAttribute('src') || e.getAttribute('href')));
  for (const asset of assets) { assert(!/^(https?:|file:|\/)/.test(asset), 'Asset must use relative path'); await fs.access(asset); }
  const report = { screen, print, mobileNoOverflow, relativeAssets: assets.length, pdfPages: pdfPages.length, a4: pdfPages.every(p => Math.abs(p.width - 595.28) < 2 && Math.abs(p.height - 841.89) < 2), printButton: printCalled, consoleErrors: errors };
  await fs.writeFile('artifacts/verification.json', JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  assert(screen.images && print.images, 'Broken image'); assert(!screen.badAnchors.length, 'Broken anchor'); assert(!screen.staleContent, 'Unrelated reference content');
  assert(!screen.pages.some(p => p.overflow) && !print.pages.some(p => p.overflow), 'Page content overlaps footer'); assert.equal(pdfPages.length, screen.pages.length); assert(report.a4); assert(mobileNoOverflow); assert.equal(errors.length, 0);
} finally { await browser.close(); }
