# MotoCare｜機車維修數位管理平台

機車維修服務業數位轉型期末專題雛形。此版本以 HTML、CSS、JavaScript 製作前端互動展示，使用瀏覽器 LocalStorage 保存示範資料；尚未連接正式後端或 MySQL。

## 本機啟動

1. 將此 Repository clone 或下載 ZIP。
2. 使用 VS Code 開啟專案資料夾。
3. 使用 Live Server 開啟 `index.html`，或直接以瀏覽器開啟 `index.html`。

## 功能

- 營運總覽與統計卡片
- 維修工單新增、搜尋、狀態更新
- 客戶與車輛資料管理
- 零件庫存新增、庫存調整與低庫存提示
- 客戶端維修進度查詢（工單編號＋手機末三碼）
- 營運報表

## 示範資料提醒

本專案為課堂展示用原型。資料預設為模擬資料並儲存在目前瀏覽器的 LocalStorage，不可用於真實客戶個資或正式營運。清除瀏覽器網站資料會重置示範資料。

## 技術規劃

目前雛形：HTML5、CSS3、Vanilla JavaScript、LocalStorage。
後續正式化建議：Node.js + Express API、MySQL、登入與角色權限、輸入驗證、備份及個資保護。

詳見 `docs/architecture.md`。
