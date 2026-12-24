# 希瓦離線導覽

離線也能用的希瓦古城景點導覽網頁。目前是測試版，只有卡爾塔米諾宣禮塔有完整導覽。

- 純靜態網頁，沒有建置步驟，由 GitHub Pages 發布 `main`。
- 本機預覽：`python -m http.server 8765`，開 `http://localhost:8765`。
- 改了網頁檔案要上線時，把 `sw.js` 的 `CACHE` 版本號加一；新增檔案要加進 `FILES`。
- 換語音檔時，更新 `places.js` 裡的 `version` 和 `bytes`。
- 資料與語音的授權見 `NOTICE`。這個 repo 是公開的，不放個資和個人行程。
