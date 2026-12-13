import { test, expect } from '@playwright/test';

const boundary = Date.UTC(2027,0,1);
const previousRates = {bronze:2.5,silver:3.5,gold:5,diamond:7,ruby:10,platinum:15};
const januaryRates = {bronze:3.5,silver:4.5,gold:6,diamond:8,ruby:11,platinum:15};

async function checkRates(page,rates) {
  for(const [tier,rate] of Object.entries(rates)) {
    const pounds=rate.toFixed(2).replace('.', '\\.');
    const label=Number.isInteger(rate)?pounds.replace('\\.00','(?:\\.00)?'):pounds;
    await expect(page.getByTestId('membership-tier-'+tier+'-tier')).toContainText(new RegExp('£'+label+'\\s*/month'));
  }
}

test('mobile open January price list disappears as all live prices change at midnight', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.clock.install({time:new Date(boundary-10000)});
  await page.clock.pauseAt(new Date(boundary-5000));
  await page.goto('/#membership');
  const banner=page.getByTestId('membership-price-notice');
  await expect(banner.getByRole('heading')).toHaveText('New prices from 1 January 2027');
  // Click the native disclosure even while the animations and clock are frozen.
  await banner.locator('summary').evaluate(el=>el.click());
  await expect(banner.locator('details')).toHaveAttribute('open','');
  await expect(banner.getByRole('list',{name:'Monthly rates from 1 January'})).toBeVisible();
  const additiveText=await page.getByTestId('addons-section').textContent();
  await checkRates(page,previousRates);
  await page.clock.runFor(4999);
  await expect(banner).toHaveCount(1);
  await checkRates(page,previousRates);
  await page.clock.runFor(1);
  await expect(banner).toHaveCount(0);
  await checkRates(page,januaryRates);
  expect(await page.getByTestId('addons-section').textContent()).toBe(additiveText);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('a mobile visit already at midnight has no announcement or reserved layout space', async ({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.clock.setFixedTime(new Date(boundary));
  await page.goto('/#membership');
  await checkRates(page,januaryRates);
  await expect(page.getByTestId('membership-price-notice')).toHaveCount(0);
  await expect(page.getByText('January prices are now in effect')).toHaveCount(0);
  await expect(page.getByTestId('membership-tier-bronze-tier')).toBeVisible();
});
