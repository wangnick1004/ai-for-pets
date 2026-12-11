# PawNote App 雛型

手機網頁 App：隨手記 → 看診摘要 → 診後照護。React（Vite）前端 + Express 伺服器；Gemini API 只在伺服器端呼叫，金鑰不進前端。

## 執行
```bash
cd app
npm install
cp .env.example .env   # 填入 GEMINI_API_KEY；不填則為「示範模式」，回傳固定虛構資料
npm run dev            # 前端 http://localhost:5173 ，API :8787
npm test               # 規則層測試
```

## 結構
| 路徑 | 內容 |
| --- | --- |
| `server/index.ts` | API：`/api/note`、`/api/summary`、`/api/aftercare` |
| `server/gemini.ts` | Gemini Interactions API 呼叫（結構化 JSON 輸出） |
| `server/schemas.ts` | 輸出欄位 Schema 與系統提示詞 |
| `server/safety.ts` | 規則層：過濾「診斷、確診、治療、保證」等字詞 |
| `server/demo.ts` | 無金鑰時的虛構回應 |
| `src/pages/` | 三個頁面 |
| `src/components/Disclaimer.tsx` | 官方指定提示文字，每頁底部顯示 |

## 資料與隱私
- 紀錄、照片只存在使用者瀏覽器（localStorage），伺服器不保存。
- 示範資料（小橘）全部虛構。
