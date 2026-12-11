/* global process, console */
/**
 * Build the downloadable résumé PDF from resume.json.
 *
 * Theme: jsonresume-theme-even (single column, real text, prints every
 * section including certificates). Chrome prints the HTML to PDF.
 *
 * Usage: npm run resume:pdf
 * Env:   CHROME_PATH  path to a Chrome/Chromium binary (default: macOS Chrome)
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { render } from 'jsonresume-theme-even';

const ROOT = resolve(import.meta.dirname, '..');
const OUTPUT_PDF = join(ROOT, 'public/assets/BharathMuppa_CV.pdf');
const CHROME =
  process.env.CHROME_PATH ||
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const resume = JSON.parse(readFileSync(join(ROOT, 'resume.json'), 'utf8'));
const htmlFile = join(mkdtempSync(join(tmpdir(), 'resume-')), 'resume.html');
writeFileSync(htmlFile, render(resume));

execFileSync(CHROME, [
  '--headless=new',
  '--disable-gpu',
  '--no-pdf-header-footer',
  `--print-to-pdf=${OUTPUT_PDF}`,
  htmlFile,
]);
console.log(`Wrote ${OUTPUT_PDF}`);
