import { test, expect } from '@playwright/test';

// 測試組設定
test.describe('進階 Playwright 測試範例', () => {
  
  // 測試前的設定
  test.beforeEach(async ({ page }) => {
    // 設定視窗大小
    await page.setViewportSize({ width: 1280, height: 720 });
    
    // 設定用戶代理
    await page.setExtraHTTPHeaders({
      'User-Agent': 'Playwright Test Bot'
    });
  });

  // 測試鍵盤操作
  test('鍵盤操作測試', async ({ page }) => {
    await page.goto('https://www.google.com');
    
    // 聚焦到搜尋框
    await page.focus('input[name="q"]');
    
    // 輸入文字
    await page.keyboard.type('Playwright');
    
    // 使用快捷鍵全選文字
    await page.keyboard.press('Control+A');
    
    // 刪除選取的文字
    await page.keyboard.press('Delete');
    
    // 重新輸入
    await page.keyboard.type('TypeScript');
    
    // 驗證輸入內容
    await expect(page.locator('input[name="q"]')).toHaveValue('TypeScript');
  });

  // 測試滑鼠操作
  test('滑鼠操作測試', async ({ page }) => {
    await page.goto('https://www.google.com');
    
    // 右鍵點擊搜尋框
    await page.click('input[name="q"]', { button: 'right' });
    
    // 懸停在搜尋按鈕上
    const searchButton = page.locator('input[name="btnK"]');
    await searchButton.hover();
    
    // 驗證按鈕仍然可見
    await expect(searchButton).toBeVisible();
  });

  // 測試等待條件
  test('等待條件測試', async ({ page }) => {
    await page.goto('https://www.google.com');
    
    // 等待元素出現
    await page.waitForSelector('input[name="q"]');
    
    // 等待元素消失（如果有的話）
    // await page.waitForSelector('.loading-spinner', { state: 'hidden' });
    
    // 等待網路請求完成
    await page.waitForLoadState('networkidle');
    
    // 等待特定時間
    await page.waitForTimeout(1000);
  });

  // 測試多個頁面
  test('多頁面測試', async ({ browser }) => {
    // 建立多個頁面
    const page1 = await browser.newPage();
    const page2 = await browser.newPage();
    
    // 在不同頁面執行操作
    await page1.goto('https://www.google.com');
    await page2.goto('https://www.github.com');
    
    // 驗證兩個頁面都正確載入
    await expect(page1).toHaveTitle(/Google/);
    await expect(page2).toHaveTitle(/GitHub/);
    
    // 關閉頁面
    await page1.close();
    await page2.close();
  });

  // 測試 Cookie 和 Local Storage
  test('儲存測試', async ({ page, context }) => {
    await page.goto('https://www.google.com');
    
    // 設定 Cookie
    await context.addCookies([
      {
        name: 'test-cookie',
        value: 'test-value',
        domain: '.google.com',
        path: '/'
      }
    ]);
    
    // 設定 Local Storage
    await page.evaluate(() => {
      localStorage.setItem('test-key', 'test-value');
    });
    
    // 重新載入頁面
    await page.reload();
    
    // 驗證 Cookie 和 Local Storage 仍然存在
    const cookies = await context.cookies();
    const testCookie = cookies.find(cookie => cookie.name === 'test-cookie');
    expect(testCookie?.value).toBe('test-value');
    
    const localStorageValue = await page.evaluate(() => {
      return localStorage.getItem('test-key');
    });
    expect(localStorageValue).toBe('test-value');
  });

  // 測試網路攔截
  test('網路攔截測試', async ({ page }) => {
    // 攔截網路請求
    await page.route('**/*.{png,jpg,jpeg}', route => {
      console.log('攔截到圖片請求:', route.request().url());
      route.continue();
    });
    
    // 攔截 API 請求並修改回應
    await page.route('**/api/**', async route => {
      const response = await route.fetch();
      const json = await response.json();
      
      // 修改回應資料
      json.modified = true;
      
      await route.fulfill({
        response,
        json
      });
    });
    
    await page.goto('https://www.google.com');
  });

  // 測試錯誤處理
  test('錯誤處理測試', async ({ page }) => {
    // 監聽頁面錯誤
    page.on('pageerror', error => {
      console.log('頁面錯誤:', error.message);
    });
    
    // 監聽請求失敗
    page.on('requestfailed', request => {
      console.log('請求失敗:', request.url());
    });
    
    await page.goto('https://www.google.com');
    
    // 故意觸發錯誤（如果有的話）
    try {
      await page.evaluate(() => {
        // 故意執行會出錯的程式碼
        throw new Error('測試錯誤');
      });
    } catch (error) {
      console.log('捕獲到錯誤:', error.message);
    }
  });

  // 測試效能監控
  test('效能監控測試', async ({ page }) => {
    // 開始追蹤效能
    await page.context().tracing.start({ screenshots: true, snapshots: true });
    
    await page.goto('https://www.google.com');
    
    // 執行一些操作
    await page.fill('input[name="q"]', 'Playwright');
    await page.press('input[name="q"]', 'Enter');
    
    // 停止追蹤並儲存
    await page.context().tracing.stop({ path: 'trace.zip' });
  });
});
