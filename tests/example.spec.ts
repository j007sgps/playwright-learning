import { test, expect } from '@playwright/test';

// 基本測試範例
test('基本頁面載入測試', async ({ page }) => {
  // 導航到 Google 首頁
  await page.goto('https://www.google.com');
  
  // 驗證頁面標題包含 "Google"
  await expect(page).toHaveTitle(/Google/);
  
  // 驗證搜尋框存在
  const searchBox = page.locator('input[name="q"]');
  await expect(searchBox).toBeVisible();
});

// 測試表單填寫和提交
test('搜尋功能測試', async ({ page }) => {
  await page.goto('https://www.google.com');
  
  // 填寫搜尋關鍵字
  await page.fill('input[name="q"]', 'Playwright 測試');
  
  // 按下 Enter 鍵提交搜尋
  await page.press('input[name="q"]', 'Enter');
  
  // 等待搜尋結果載入
  await page.waitForLoadState('networkidle');
  
  // 驗證搜尋結果頁面包含搜尋關鍵字
  await expect(page.locator('body')).toContainText('Playwright');
});

// 測試截圖功能
test('截圖測試', async ({ page }) => {
  await page.goto('https://www.google.com');
  
  // 截取整個頁面
  await page.screenshot({ path: 'screenshots/google-homepage.png', fullPage: true });
  
  // 截取特定元素
  const searchBox = page.locator('input[name="q"]');
  await searchBox.screenshot({ path: 'screenshots/search-box.png' });
});

// 測試多個瀏覽器
test('跨瀏覽器測試', async ({ page, browserName }) => {
  await page.goto('https://www.google.com');
  
  // 根據瀏覽器類型執行不同的測試邏輯
  if (browserName === 'chromium') {
    console.log('在 Chromium 瀏覽器中執行測試');
  } else if (browserName === 'firefox') {
    console.log('在 Firefox 瀏覽器中執行測試');
  } else if (browserName === 'webkit') {
    console.log('在 WebKit 瀏覽器中執行測試');
  }
  
  await expect(page).toHaveTitle(/Google/);
});

// 測試 API 請求
test('API 測試範例', async ({ request }) => {
  // 發送 GET 請求到 JSONPlaceholder API
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
  
  // 驗證回應狀態碼
  expect(response.status()).toBe(200);
  
  // 驗證回應內容
  const data = await response.json();
  expect(data.id).toBe(1);
  expect(data.title).toBeDefined();
});

// 測試檔案上傳
test('檔案上傳測試', async ({ page }) => {
  await page.goto('https://cgi-lib.berkeley.edu/ex/fup.html');
  
  // 上傳檔案
  await page.setInputFiles('input[type="file"]', 'tests/example.spec.ts');
  
  // 點擊提交按鈕
  await page.click('input[type="submit"]');
  
  // 等待回應
  await page.waitForLoadState('networkidle');
});
