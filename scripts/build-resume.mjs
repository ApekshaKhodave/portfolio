/**
 * Generates the A4 resume PDF from resume/Apeksha-Khodave-Resume.html.
 *
 *   node scripts/build-resume.mjs           -> writes public/Apeksha-Khodave-Resume.pdf
 *   node scripts/build-resume.mjs --check   -> writes to a temp file and prints QA info
 *
 * Requires Playwright's Chromium (or a local Chrome/Edge fallback).
 */
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(root, 'resume', 'Apeksha-Khodave-Resume.html');
const target = path.join(root, 'public', 'Apeksha-Khodave-Resume.pdf');
const preview = path.join(root, 'qa-shots', 'resume-preview.png');

const candidates = [
  process.env.CHROME_PATH,
  'C:/Users/Apeksha/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

const executablePath = candidates.find((p) => fs.existsSync(p));

const browser = await chromium.launch({ executablePath, headless: true });
const context = await browser.newContext({
  viewport: { width: 794, height: 1123 },
  deviceScaleFactor: 2,
});
const page = await context.newPage();
await page.goto(pathToFileURL(source).href, { waitUntil: 'load' });
await page.emulateMedia({ media: 'print' });
await page.waitForTimeout(300);

// Screen-media preview at A4 width helps spot layout problems quickly.
await page.emulateMedia({ media: 'screen' });
await page.evaluate(() => {
  document.body.style.margin = '0';
  document.body.style.boxShadow = 'none';
});
fs.mkdirSync(path.dirname(preview), { recursive: true });
await page.screenshot({ path: preview, fullPage: true });

await page.emulateMedia({ media: 'print' });
await page.pdf({
  path: target,
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: '11mm', right: '13mm', bottom: '10mm', left: '13mm' },
});

const pdf = fs.readFileSync(target);
const raw = pdf.toString('latin1');
const pageMatches = raw.match(/\/Type\s*\/Page[^s]/g) ?? [];
const countMatch = raw.match(/\/Count\s+(\d+)/);
const pages = countMatch ? Number(countMatch[1]) : pageMatches.length;

console.log(`Resume PDF: ${path.relative(root, target)} (${(pdf.length / 1024).toFixed(1)} KB, ${pages} page${pages === 1 ? '' : 's'})`);
console.log(`Preview:    ${path.relative(root, preview)}`);

await browser.close();

if (pages !== 1) {
  console.error(`Expected a single-page resume but found ${pages} pages. Trim content or spacing.`);
  process.exitCode = 1;
}
