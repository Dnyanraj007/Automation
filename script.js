const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto('https://www.bajajfinserv.in/personal-loan');
  await page.waitForLoadState('networkidle');

  const text = await page.locator('body').innerText();
  console.log(text);

  await browser.close();
})();
