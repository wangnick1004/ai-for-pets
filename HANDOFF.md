# 交接：AI for Pets 參賽（PawNote）

最後更新：2026-12-11。接手前先讀這份，再用 graphify 查程式碼（見 `AGENTS.md`）。

## 目標與期限
- 比賽：AI for Pets 創新徵件計畫，主題「照護 Veterinary Care」，**個人參賽**。
- **報名與繳件同為 2027/1/6（三）17:00 截止**，無獨立報名期限；目標 1/5 送件。
- 繳交：15 頁內提案 PDF（官方 PPTX 模板）＋ 3 分鐘內 Demo 影片連結（YouTube 不公開）。
- 若入圍：1/27 公布，2/17 Demo Day，需可操作雛型與 GitHub 連結（就是本 repo）。
- 規則與配分：`docs/rules.md`；時程：`docs/timeline.md`。

## 已定案的決定
| 事項 | 決定 | 依據 |
| --- | --- | --- |
| 作品 | PawNote 毛孩看診小幫手：隨手記 → 看診摘要 → 診後照護 | 參賽包推薦方向 1 |
| App 開發 | Claude Code 在 `app/` 寫（Vite + React + TS ＋ Express） | 使用者熟悉 Claude Code |
| App 內 AI | Gemini API（`@google/genai` 3.9 Interactions API，預設 `gemini-3.8-flash`，`GEMINI_MODEL` 可換） | 免費額度、原生吃語音與照片 |
| 簡報 | PowerPoint 編官方模板，草稿 `slides/outline.md` | 使用者習慣 |
| 影片 | Remotion 組片 ＋ whisper.cpp 從親錄旁白產字幕，腳本 `video/script.md` | 使用者用過 |
| 程式碼地圖 | graphify（`graphify-out/`），供 agent 接手時查詢 | 2026-12-11 加入 |

## 目前狀態
- [x] repo 與文件結構、規則、時程、簡報草稿、影片腳本、AI 使用說明
- [x] App 雛型三個頁面可操作（示範模式）；規則層＋4 個單元測試通過；瀏覽器實測無主控台錯誤
- [ ] **尚未用真實 Gemini 金鑰測過**（使用者需到 aistudio.google.com/apikey 申請）
- [ ] 20 筆虛構測試案例與漏抓率評測腳本（`tests/cases/`，結果進簡報第 10 頁）
- [ ] 訪談 5 位飼主＋1 位獸醫（使用者親自做，`research/interviews/TEMPLATE.md`）
- [ ] 架構圖、旅程圖 SVG（簡報第 5、9 頁與影片共用）
- [ ] Remotion 影片專案（`video/`）
- [ ] 簡報完稿、官網報名與送件（使用者親自做）

## 不能違反的規則
- 只做「資訊整理、照護提醒、輔助判斷」；不寫診斷、治療、保證、取代獸醫。AI 輸出一律經 `app/server/safety.ts`。
- 每個健康資訊畫面底部要有官方提示文字（`shared/types.ts` 的 `DISCLAIMER`）。
- 標【你填】的內容（訪談、實測數字、競品功能）必須來自使用者的真實資料，不能由 AI 編造。
- 示範資料全部虛構；不用未授權的病歷、他人寵物影像或聲音。
- API 金鑰只放 `app/.env`（已 gitignore），不進前端、不進 git。
- 報名、勾選同意文件、錄旁白、上傳都由使用者本人做。

## 開工指令
新 session 請選雲端環境 **ai-for-pets**：開機時會自動安裝 graphify 與 `app/` 的套件，下面前兩行可以跳過。

```bash
uv tool install graphifyy          # 非 ai-for-pets 環境才需要；.claude/settings.json 的 hook 需要 graphify 在 PATH 上
cd app && npm install && npm test && npm run dev   # 無金鑰即示範模式
graphify update .                  # 改完程式碼後更新圖譜（不需 API）
```
