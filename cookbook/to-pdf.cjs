const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const htmlPath = path.join(__dirname, 'ThePromptChef-Cookbook.html');
  const pdfPath = path.join(__dirname, 'ThePromptChef-Cookbook.pdf');

  console.log('Launching browser...');
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  console.log('Loading cookbook HTML...');
  await page.goto(`file:///${htmlPath.replace(/\\/g, '/')}`, {
    waitUntil: 'networkidle0',
    timeout: 60000,
  });

  // Wait for fonts to load
  await page.evaluateHandle('document.fonts.ready');
  await new Promise(r => setTimeout(r, 2000));

  console.log('Generating PDF...');
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
    preferCSSPageSize: true,
  });

  await browser.close();

  const fs = require('fs');
  const size = (fs.statSync(pdfPath).size / 1024 / 1024).toFixed(2);
  console.log(`PDF generated: ${pdfPath}`);
  console.log(`File size: ${size} MB`);
})();
