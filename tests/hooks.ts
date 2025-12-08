import { test as base } from '@playwright/test';
import fs from 'fs';
import path from 'path';

export const test = base;

test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    const screenshotPath = path.join('allure-results', `${testInfo.title.replace(/\s+/g,'_')}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });
    testInfo.attachments.push({
      name: 'screenshot',
      path: screenshotPath,
      contentType: 'image/png'
    });
  }
});
