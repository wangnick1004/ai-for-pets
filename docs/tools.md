# 工具選擇（個人參賽，2026/12/11 決定）

| 工作 | 工具 | 產出放哪裡 |
| --- | --- | --- |
| 雛型 App | Claude Code 在本 repo 開發（Vite + React + TypeScript，手機網頁） | `app/` |
| App 內的 AI | Gemini API（Interactions API，預設 gemini-3.8-flash，可用 GEMINI_MODEL 換）——12/11 決定 | `app/` |
| API 金鑰 | 只放伺服器端 `app/.env`，不進 git、不進前端 | `app/` |
| 訪談整理 | 訪談逐字稿貼給 Claude 歸納；痛點由你挑選 | `research/interviews/` |
| 測試資料與評測 | Claude 產生 20 段虛構口述（你檢查），腳本自動跑漏抓率 | `tests/` |
| 簡報 | PowerPoint 編輯官方 PPTX 模板；內容草稿在 `slides/outline.md` | `slides/` |
| 架構圖、旅程圖 | Claude Code 產生 SVG，同一份圖用在簡報與影片 | `slides/assets/` |
| 錄屏 | 手機或瀏覽器錄 App 操作 | `video/footage/`（不進 git） |
| Demo 影片 | Remotion（React 寫影片）：片頭、旅程圖、架構圖動畫、錄屏片段組合 | `video/` |
| 字幕 | whisper.cpp 從你親錄的旁白產生字幕，人工校對後給 Remotion 燒入 | `video/` |
| 影片託管 | YouTube 不公開 | — |

## 為什麼這樣選
- Claude Code 寫 App 和 Remotion 都是 React，同一套技術、同一個 repo，決賽要交的 GitHub 直接就是這個 repo。
- App 用 Gemini：免費額度夠 Demo，而且能直接吃語音；若改用 Claude API，語音要先經 whisper 轉文字。
- 架構圖做成程式產生的 SVG，簡報第 9 頁和影片 2:30 用同一張，改一次兩邊都更新。
- 個人參賽時間有限：影片的圖卡與字幕全部自動化，人力留給訪談、錄旁白和實測。
