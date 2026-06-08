# 🍰 Dessert Flow — 甜點店進銷貨庫存 App

每日甜點進貨 / 銷貨、即時庫存與報廢統計的單頁式行動網頁 App。
使用 React + Vite + Tailwind CSS，資料以瀏覽器 `localStorage` 保存（純前端、免後端）。

## 功能

- **首頁總覽**：今日營收、今日銷售、今日報廢、總庫存；即時庫存狀態（低於 3 件標紅）；本月報廢原因統計
- **商品**：新增 / 編輯 / 刪除甜點品項（分類、售價、成本）
- **進銷貨**：銷貨 / 進貨分頁紀錄，自動計算金額
- **報廢**：依品項、依原因統計，完整報廢紀錄
- 庫存自動連動：進貨(＋)、銷貨(－)、報廢(－)

## 本地開發

需要 Node.js 18 以上。

```bash
npm install     # 安裝套件
npm run dev     # 啟動開發伺服器（預設 http://localhost:5173）
npm run build   # 打包到 dist/
npm run preview # 預覽打包結果
```

## 部署到 GitHub Pages

本專案使用 `HashRouter`，部署到任何靜態主機都不需設定 server rewrite。

1. 建立 GitHub repo 並推送程式碼：
   ```bash
   git init
   git add .
   git commit -m "init: dessert flow app"
   git branch -M main
   git remote add origin https://github.com/你的帳號/你的repo.git
   git push -u origin main
   ```
2. 安裝部署套件並設定：
   ```bash
   npm install --save-dev gh-pages
   ```
   在 `package.json` 加入：
   ```json
   "homepage": "https://你的帳號.github.io/你的repo",
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```
   並把 `vite.config.js` 的 `base` 改成 `"/你的repo/"`。
3. 執行 `npm run deploy`，到 repo Settings → Pages 將來源設為 `gh-pages` 分支。

也可直接拖曳 `dist/` 到 Netlify / Vercel 部署。

## 技術

- React 18 · React Router 6 · Vite 6 · Tailwind CSS 3 · lucide-react
- 字體：Noto Serif TC（標題）+ Noto Sans TC（內文）

## 資料儲存

所有資料存在瀏覽器 `localStorage`（key：`dessert-flow-data-v1`），
清除瀏覽器資料會一併清除。如需多裝置同步，可改接後端 / Firebase / Supabase。
