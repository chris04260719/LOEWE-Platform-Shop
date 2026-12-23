# LOEWE 線上精品店（LOEWE Platform Shop）

以 **React 19 + TypeScript + Vite 8 + Tailwind CSS v4** 打造的 LOEWE 線上精品店前端展示平台，包含首頁新品焦點、分類目錄篩選、商品詳情、願望清單、購物車結帳與會員服務檢視。

---

## 技術棧

- **框架**：React 19 (`react`, `react-dom`)
- **語言**：TypeScript 7
- **建置工具**：Vite 8 (`@vitejs/plugin-react`)
- **樣式**：Tailwind CSS v4 (`@tailwindcss/vite`, `tailwindcss`)
- **部署**：GitHub Actions → GitHub Pages

---

## 專案結構

```text
LOEWE-Platform-Shop/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages 自動建置與部署工作流程
├── src/
│   ├── assets/images/          # 本地備援商品圖片
│   ├── components/             # 共用元件（Header、BottomNav、ProductCard 等）
│   ├── data/                   # 商品、分類與門市資料
│   ├── views/                  # 頁面檢視（首頁、目錄、詳情、願望清單、購物車、會員）
│   ├── App.tsx                 # 主應用狀態與視圖切換
│   ├── index.css               # Tailwind v4 主題設定與全域樣式
│   ├── main.tsx                # React 進入點
│   └── types.ts                # TypeScript 型別定義
├── .env.example                # 環境變數範本（實際 .env 不進版控）
├── .gitignore                  # Git 忽略清單
├── index.html                  # HTML 入口文件
├── package.json                # 專案設定與腳本
├── tsconfig.json               # TypeScript 設定
└── vite.config.ts              # Vite 建置與資源複製設定
```

---

## 環境需求與前置設定

- **Node.js**：`>= 20.19.0`（本機驗證環境：`Node.js v26.15.1`、`npm 11.21.3`）

### Windows PowerShell 常見問題排除

若在 Windows PowerShell 執行 `npm` 時遇到 `PSSecurityException`（`因為這個系統上已停用指令碼執行，所以無法載入 npm.ps1`），請於終端機執行以下指令允許目前使用者執行本機已簽署／本機指令碼：

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

（出現確認提示時輸入 `Y` 並按 `Enter`。）

---

## 本地開發與常用指令

```bash
# 1. 安裝套件依賴
npm install

# 2. 啟動開發伺服器（預設於 http://localhost:3000）
npm run dev

# 3. 執行 TypeScript 型別檢查
npm run typecheck

# 4. 建置正式環境檔案（輸出至 dist/）
npm run build

# 5. 本機預覽建置結果（預設於 http://localhost:4173）
npm run preview

# 6. 清除 dist/ 建置產物（跨平台 Node 腳本）
npm run clean
```

---

## GitHub Actions 自動部署上線

專案已內建 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)，會在以下時機自動執行：
- 推送程式碼至 `main` 分支時（`push`）
- 於 GitHub 專案頁面的 **Actions** 分頁手動點擊 **Run workflow**（`workflow_dispatch`）

### 工作流程步驟

1. **Checkout & Setup Node.js**：使用 Node.js 22 並快取 npm 依賴。
2. **Install & Typecheck**：執行 `npm ci` 與 `npm run typecheck`，確保型別無誤。
3. **Configure Pages & Build**：透過 `actions/configure-pages` 取得 GitHub Pages 的基底路徑（`VITE_BASE_PATH`），執行 `npm run build` 產生 `dist/`，並複製 `dist/index.html` 為 `dist/404.html`。
4. **Upload & Deploy**：上傳 artifact 並部署至 `github-pages` 環境。

### 首次啟用 GitHub Pages 設定

1. 將本地變更推送至 GitHub `main` 分支：
   ```bash
   git add .
   git commit -m "chore: configure package.json, gitignore, GitHub Actions deploy, and README"
   git push origin main
   ```
2. 前往 GitHub Repository 的 **Settings → Pages**。
3. 在 **Build and deployment → Source** 下拉選單中選擇 **GitHub Actions**。
4. 前往 **Actions** 分頁確認 `Deploy to GitHub Pages` 執行成功，即可透過顯示的網址瀏覽線上網站。

---

## 專案設定與調整紀錄

1. **`package.json` 最佳化**：
   - 更新專案名稱為 `loewe-platform-shop`、`version` 為 `1.0.0`，並加上 `engines.node`（`>=20.19.0`）與 `typecheck` 腳本。
   - 移除模板遺留且未在程式碼中使用的套件（包含原本造成 `vite@8` `peerOptional` 版本衝突的 `esbuild@^0.25.0`），並正確區分 `dependencies` 與 `devDependencies`。
   - 將 `clean` 腳本改為跨平台的 Node `fs.rmSync` 指令，避免 Windows 環境無法執行 `rm -rf`。
2. **`vite.config.ts` 與 `src/data/products.ts` 路徑相容調整**：
   - 支援 `VITE_BASE_PATH` 環境變數與 `import.meta.env.BASE_URL`，確保部署至 GitHub Pages 子路徑（`/LOEWE-Platform-Shop/`）時，JS/CSS 與 `src/assets/images/` 備援圖片皆可正確載入。
   - 改用標準 ESM 的 `fileURLToPath(import.meta.url)` 取代 `__dirname`，消除 Vite 8 設定載入警告。
3. **`.gitignore` 完善**：
   - 涵蓋 `node_modules/`、各套件管理器快取、建置與覆蓋率輸出（`dist/`、`build/`、`coverage/`、`.vite/`）、環境變數與金鑰檔案（`.env`、`.env.*`、`*.pem`、`*.key`、`secrets/`，並保留 `!.env.example`）、日誌與暫存檔，以及 `.vscode`、`.idea`、`.DS_Store`、`Thumbs.db` 等編輯器與作業系統檔案。
