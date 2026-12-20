// Renders cv/cv-es.html to public/cv-mohamed-aymane-el-achiri.pdf with the installed Microsoft Edge.
import { chromium } from 'playwright-core';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const browser = await chromium.launch({ channel: 'msedge' });
const page = await browser.newPage();
await page.goto(pathToFileURL(`${here}cv-es.html`).href);
await page.pdf({ path: `${here}../public/cv-mohamed-aymane-el-achiri.pdf`, format: 'A4', preferCSSPageSize: true, printBackground: true });
await browser.close();
console.log('public/cv-mohamed-aymane-el-achiri.pdf');
