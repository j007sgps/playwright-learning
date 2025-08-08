# GitHub 使用指南

這個指南將教你如何將 Playwright 學習專案上傳到 GitHub，並設定持續整合。

## 🚀 第一步：建立 GitHub 帳號

1. 前往 [GitHub.com](https://github.com)
2. 點擊 "Sign up" 註冊新帳號
3. 填寫用戶名、電子郵件和密碼
4. 完成驗證步驟

## 📁 第二步：建立新的 Repository

1. 登入 GitHub 後，點擊右上角的 "+" 號
2. 選擇 "New repository"
3. 填寫以下資訊：
   - **Repository name**: `playwright-learning`
   - **Description**: `Playwright TypeScript 學習專案`
   - **Visibility**: 選擇 Public（公開）或 Private（私人）
   - **不要**勾選 "Add a README file"（我們已經有了）
4. 點擊 "Create repository"

## 🔗 第三步：連接本地專案到 GitHub

在你的專案目錄中執行以下命令：

```bash
# 添加遠端倉庫（替換 YOUR_USERNAME 為你的 GitHub 用戶名）
git remote add origin https://github.com/YOUR_USERNAME/playwright-learning.git

# 推送程式碼到 GitHub
git branch -M main
git push -u origin main
```

## 🔄 第四步：日常開發工作流程

### 1. 修改程式碼後提交

```bash
# 查看修改的檔案
git status

# 添加修改的檔案
git add .

# 提交修改
git commit -m "描述你的修改"

# 推送到 GitHub
git push
```

### 2. 建立新分支進行功能開發

```bash
# 建立並切換到新分支
git checkout -b feature/new-test

# 進行修改...

# 提交修改
git add .
git commit -m "新增測試功能"

# 推送新分支到 GitHub
git push -u origin feature/new-test
```

### 3. 建立 Pull Request

1. 在 GitHub 上，你會看到新分支的推送通知
2. 點擊 "Compare & pull request"
3. 填寫 PR 描述
4. 點擊 "Create pull request"

## 🧪 第五步：查看測試結果

1. 每次推送程式碼時，GitHub Actions 會自動執行測試
2. 在 GitHub 專案頁面，點擊 "Actions" 標籤
3. 查看測試執行狀態和結果
4. 如果測試失敗，可以下載測試報告進行分析

## 📊 第六步：查看測試報告

1. 在 Actions 頁面，點擊失敗的測試執行
2. 在 "Artifacts" 部分下載 `playwright-report`
3. 解壓縮並在瀏覽器中開啟 `index.html` 查看詳細報告

## 🔧 進階功能

### 1. 設定分支保護

1. 前往 Settings > Branches
2. 點擊 "Add rule"
3. 設定分支名稱（如 `main`）
4. 勾選 "Require status checks to pass before merging"
5. 選擇 "Playwright Tests" 作為必要檢查

### 2. 設定 Issue 模板

建立 `.github/ISSUE_TEMPLATE/bug_report.md`：

```markdown
---
name: Bug report
about: Create a report to help us improve
title: ''
labels: bug
assignees: ''

---

**描述錯誤**
簡潔描述錯誤內容

**重現步驟**
1. 前往 '...'
2. 點擊 '...'
3. 滾動到 '...'
4. 看到錯誤

**預期行為**
簡潔描述你期望發生的事情

**截圖**
如果適用，添加截圖以幫助解釋問題

**環境資訊**
- OS: [例如 Windows 10]
- Browser: [例如 Chrome]
- Version: [例如 22]

**其他資訊**
添加關於問題的其他上下文
```

### 3. 設定 Pull Request 模板

建立 `.github/pull_request_template.md`：

```markdown
## 描述
簡潔描述這個 PR 的內容

## 變更類型
- [ ] Bug fix (修復錯誤)
- [ ] New feature (新功能)
- [ ] Breaking change (破壞性變更)
- [ ] Documentation update (文件更新)

## 測試
- [ ] 本地測試通過
- [ ] 新增測試案例
- [ ] 更新現有測試

## 檢查清單
- [ ] 程式碼符合專案風格
- [ ] 自測完成
- [ ] 文件已更新
- [ ] 沒有新增警告
```

## 🎯 最佳實踐

### 1. 提交訊息規範

使用清晰的提交訊息：

```bash
# 好的提交訊息
git commit -m "feat: 新增登入功能測試"
git commit -m "fix: 修復搜尋框定位問題"
git commit -m "docs: 更新 README 文件"

# 避免的提交訊息
git commit -m "fix bug"
git commit -m "update"
```

### 2. 分支命名規範

```bash
# 功能分支
git checkout -b feature/user-authentication
git checkout -b feature/api-testing

# 修復分支
git checkout -b fix/search-bug
git checkout -b fix/typo-in-readme

# 熱修復分支
git checkout -b hotfix/critical-security-fix
```

### 3. 定期同步主分支

```bash
# 切換到主分支
git checkout main

# 拉取最新變更
git pull origin main

# 切換回功能分支
git checkout feature/your-feature

# 合併主分支變更
git merge main
```

## 🆘 常見問題

### 1. 推送被拒絕

```bash
# 如果遠端有新的提交
git pull origin main
# 解決衝突後
git push origin main
```

### 2. 忘記提交某些檔案

```bash
# 添加遺漏的檔案
git add forgotten-file.js

# 修改最後一次提交
git commit --amend --no-edit
```

### 3. 撤銷最後一次提交

```bash
# 保留修改但撤銷提交
git reset --soft HEAD~1

# 完全撤銷提交和修改
git reset --hard HEAD~1
```

## 📚 學習資源

- [GitHub 官方文件](https://docs.github.com/)
- [Git 官方文件](https://git-scm.com/doc)
- [GitHub Actions 文件](https://docs.github.com/en/actions)
- [Git 工作流程](https://guides.github.com/introduction/flow/)

## 🎉 恭喜！

你現在已經學會了：
- ✅ 建立 GitHub 專案
- ✅ 上傳程式碼到 GitHub
- ✅ 使用 Git 進行版本控制
- ✅ 設定持續整合
- ✅ 查看測試報告
- ✅ 使用分支和 Pull Request

繼續練習和探索更多 GitHub 功能吧！
