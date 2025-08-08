# Playwright TypeScript 學習專案

這是一個用於學習 Playwright 和 TypeScript 的完整專案，包含各種測試範例和最佳實踐。

## 🚀 專案特色

- **完整的測試範例**：包含基本到進階的 Playwright 測試案例
- **TypeScript 支援**：完整的 TypeScript 配置和型別支援
- **多瀏覽器測試**：支援 Chromium、Firefox、WebKit 和行動裝置
- **視覺化報告**：HTML 測試報告和截圖功能
- **CI/CD 就緒**：適合整合到持續整合流程

## 📁 專案結構

```
playwright-learning/
├── tests/                    # 測試檔案目錄
│   ├── example.spec.ts      # 基本測試範例
│   └── advanced.spec.ts     # 進階測試範例
├── screenshots/             # 測試截圖目錄
├── playwright.config.ts     # Playwright 配置檔案
├── tsconfig.json           # TypeScript 配置檔案
├── package.json            # 專案依賴和腳本
└── README.md               # 專案說明文件
```

## 🛠️ 安裝和設定

### 前置需求
- Node.js (版本 16 或更高)
- npm 或 yarn

### 安裝步驟

1. **克隆專案**
   ```bash
   git clone <your-repository-url>
   cd playwright-learning
   ```

2. **安裝依賴**
   ```bash
   npm install
   ```

3. **安裝瀏覽器**
   ```bash
   npm run test:install
   ```

## 🧪 執行測試

### 基本測試命令

```bash
# 執行所有測試
npm test

# 在有頭模式下執行測試（可以看到瀏覽器）
npm run test:headed

# 除錯模式執行測試
npm run test:debug

# 開啟 Playwright UI 模式
npm run test:ui

# 查看測試報告
npm run test:report
```

### 特定測試

```bash
# 執行特定測試檔案
npx playwright test example.spec.ts

# 執行特定測試案例
npx playwright test -g "基本頁面載入測試"

# 在特定瀏覽器上執行
npx playwright test --project=chromium
```

## 📚 學習內容

### 基本概念
- **頁面操作**：導航、點擊、填寫表單
- **元素定位**：CSS 選擇器、XPath、文字內容
- **斷言**：驗證頁面狀態和元素屬性
- **等待**：等待元素出現、網路請求完成

### 進階功能
- **多瀏覽器測試**：跨瀏覽器相容性測試
- **行動裝置測試**：響應式設計測試
- **API 測試**：HTTP 請求測試
- **檔案操作**：上傳、下載檔案
- **網路攔截**：修改請求和回應
- **效能監控**：追蹤和效能分析

### 測試最佳實踐
- **測試隔離**：每個測試獨立執行
- **資料清理**：測試後清理狀態
- **錯誤處理**：優雅的錯誤處理
- **可維護性**：可讀和可維護的測試程式碼

## 🎯 測試範例說明

### example.spec.ts
包含以下測試案例：
- 基本頁面載入測試
- 搜尋功能測試
- 截圖功能測試
- 跨瀏覽器測試
- API 測試範例
- 檔案上傳測試

### advanced.spec.ts
包含以下進階功能：
- 鍵盤和滑鼠操作
- 等待條件和超時
- 多頁面測試
- Cookie 和 Local Storage 操作
- 網路請求攔截
- 錯誤處理和監聽
- 效能追蹤

## 🔧 配置說明

### Playwright 配置 (playwright.config.ts)
- **測試目錄**：`./tests`
- **瀏覽器專案**：Chromium、Firefox、WebKit、行動裝置
- **報告器**：HTML 報告
- **截圖和影片**：失敗時自動儲存
- **網路追蹤**：重試時啟用

### TypeScript 配置 (tsconfig.json)
- **目標版本**：ES2020
- **模組系統**：CommonJS
- **嚴格模式**：啟用所有嚴格檢查
- **源碼映射**：支援除錯

## 📊 測試報告

執行測試後，可以查看詳細的 HTML 報告：

```bash
npm run test:report
```

報告包含：
- 測試結果摘要
- 失敗測試的詳細資訊
- 截圖和影片
- 效能指標
- 執行時間統計

## 🚀 下一步學習

1. **自定義測試**：根據你的需求修改測試案例
2. **整合 CI/CD**：設定 GitHub Actions 或 Jenkins
3. **效能測試**：加入效能基準測試
4. **視覺回歸測試**：比較頁面截圖
5. **API 測試**：擴展 API 測試覆蓋範圍

## 🤝 貢獻

歡迎提交 Issue 和 Pull Request 來改善這個專案！

## 📄 授權

本專案採用 ISC 授權條款。

## 🔗 相關資源

- [Playwright 官方文件](https://playwright.dev/)
- [TypeScript 官方文件](https://www.typescriptlang.org/)
- [Playwright 最佳實踐](https://playwright.dev/docs/best-practices)
- [測試自動化指南](https://playwright.dev/docs/intro)
