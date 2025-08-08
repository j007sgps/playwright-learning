import { test, expect } from '@playwright/test';

// 簡單的測試範例
test('基本頁面測試', async ({ page }) => {
  // 導航到一個簡單的測試頁面
  await page.goto('https://example.com');
  
  // 驗證頁面標題
  await expect(page).toHaveTitle(/Example Domain/);
  
  // 驗證頁面包含特定文字
  await expect(page.locator('body')).toContainText('Example Domain');
});

// 測試頁面元素
test('元素測試', async ({ page }) => {
  await page.goto('https://example.com');
  
  // 驗證標題元素存在
  const heading = page.locator('h1');
  await expect(heading).toBeVisible();
  await expect(heading).toHaveText('Example Domain');
  
  // 驗證段落元素存在
  const paragraph = page.locator('p');
  await expect(paragraph.first()).toBeVisible();
});

// 測試截圖功能
test('截圖測試', async ({ page }) => {
  await page.goto('https://example.com');
  
  // 截取整個頁面
  await page.screenshot({ 
    path: 'screenshots/example-page.png', 
    fullPage: true 
  });
  
  // 截取特定元素
  const heading = page.locator('h1');
  await heading.screenshot({ 
    path: 'screenshots/example-heading.png' 
  });
});

// 測試 API
test('API 測試', async ({ request }) => {
  // 測試 HTTPBin API
  const response = await request.get('https://httpbin.org/get');
  
  // 驗證回應狀態碼
  expect(response.status()).toBe(200);
  
  // 驗證回應內容
  const data = await response.json();
  expect(data.url).toBe('https://httpbin.org/get');
});

// 測試表單提交
test('表單測試', async ({ page }) => {
  // 導航到 HTTPBin 的表單測試頁面
  await page.goto('https://httpbin.org/forms/post');
  
  // 填寫表單
  await page.fill('input[name="custname"]', '測試用戶');
  await page.fill('input[name="custtel"]', '123456789');
  await page.fill('input[name="custemail"]', 'test@example.com');
  
  // 選擇下拉選單
  await page.selectOption('select[name="size"]', 'medium');
  
  // 選擇單選按鈕
  await page.check('input[name="topping"][value="bacon"]');
  
  // 填寫文字區域
  await page.fill('textarea[name="comments"]', '這是一個測試評論');
  
  // 提交表單
  await page.click('input[type="submit"]');
  
  // 等待回應
  await page.waitForLoadState('networkidle');
  
  // 驗證回應頁面包含提交的資料
  await expect(page.locator('body')).toContainText('測試用戶');
  await expect(page.locator('body')).toContainText('test@example.com');
});
