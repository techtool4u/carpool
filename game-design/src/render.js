const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 2000 }, deviceScaleFactor: 2 });
  await p.goto('file://' + path.resolve(__dirname, 'mockups.html'));
  await p.waitForTimeout(1500);
  const names = ['01-gameplay','02-home-map','03-level-complete','04-continue-offer','05-shop','06-season-pass','07-gallery-daily'];
  for (let i = 0; i < names.length; i++) {
    await p.locator('#s' + (i + 1)).screenshot({ path: path.resolve(__dirname, '../mockups/' + names[i] + '.png') });
  }
  await b.close();
})();
