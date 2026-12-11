# Graph Report - ai-for-pets  (2026-12-11)

## Corpus Check
- 37 files · ~4,960 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 173 nodes · 267 edges · 22 communities (11 shown, 11 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 1 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `03cb3e6c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- index.ts
- Note.tsx
- compilerOptions
- safety.ts
- scripts
- PawNote App 雛型
- 訪談紀錄（真實資料，不可由 AI 產生）
- AI for Pets 參賽工作區：PawNote 毛孩看診小幫手
- 規則重點（2026/12/11 讀官網）
- 工具選擇（個人參賽，2026/12/11 決定）
- .claude/CLAUDE.md
- ai-usage.md
- timeline.md
- ai-studio-starter.md
- outline.md
- cases/README.md
- script.md
- dependencies
- 交接：AI for Pets 參賽（PawNote）
- AI for Pets 參賽工作區

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 12 edges
2. `react` - 9 edges
3. `MediaInput()` - 8 edges
4. `NotePage()` - 7 edges
5. `useStored()` - 7 edges
6. `交接：AI for Pets 參賽（PawNote）` - 6 edges
7. `NoteEntry` - 6 edges
8. `App()` - 6 edges
9. `AftercarePage()` - 6 edges
10. `scripts` - 6 edges

## Surprising Connections (you probably didn't know these)
- `addPhotos()` --indirect_call--> `fileToDataUrl()`  [INFERRED]
  app/src/components/MediaInput.tsx → app/src/api.ts
- `send()` --calls--> `filterDeep()`  [EXTRACTED]
  app/server/index.ts → app/server/safety.ts
- `toggleRecord()` --calls--> `fileToDataUrl()`  [EXTRACTED]
  app/src/components/MediaInput.tsx → app/src/api.ts
- `mode()` --calls--> `hasKey()`  [EXTRACTED]
  app/server/index.ts → app/server/gemini.ts
- `MediaInput()` --calls--> `fileToDataUrl()`  [EXTRACTED]
  app/src/components/MediaInput.tsx → app/src/api.ts

## Import Cycles
- None detected.

## Communities (22 total, 11 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.11
Nodes (25): devDependencies, concurrently@^10.1.0, tsx@^4.23.15, @types/express@^5.0.6, @types/node@^26.6.12, @types/react@^19.3.3, @types/react-dom@^19.3.0, typescript@^7.0.2 (+17 more)

### Community 1 - "index.ts"
Cohesion: 0.13
Nodes (18): demoAftercare, demoNote(), demoSummary, generateJson(), hasKey(), MediaPart, app, mode() (+10 more)

### Community 2 - "Note.tsx"
Cohesion: 0.14
Nodes (24): ApiResult, DISCLAIMER, Medication, NoteEntry, Observation, VisitSummary, fileToDataUrl(), fmtTime() (+16 more)

### Community 3 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, esModuleInterop, jsx, lib, module, moduleResolution, noEmit, resolveJsonModule (+5 more)

### Community 4 - "safety.ts"
Cohesion: 0.48
Nodes (5): BLOCKED_TERMS, filterDeep(), walk(), filterText(), REPLACEMENT

### Community 5 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, dev, start, test, typecheck

### Community 6 - "PawNote App 雛型"
Cohesion: 0.40
Nodes (4): PawNote App 雛型, 執行, 結構, 資料與隱私

### Community 7 - "訪談紀錄（真實資料，不可由 AI 產生）"
Cohesion: 0.40
Nodes (4): 原話摘錄, 問題, 痛點, 訪談紀錄（真實資料，不可由 AI 產生）

### Community 8 - "AI for Pets 參賽工作區：PawNote 毛孩看診小幫手"
Cohesion: 0.50
Nodes (3): AI for Pets 參賽工作區：PawNote 毛孩看診小幫手, 原則, 資料夾

### Community 19 - "dependencies"
Cohesion: 0.17
Nodes (10): dependencies, dotenv@^18.0.10, express@^5.3.0, @google/genai@^3.9.0, react@^19.3.1, react-dom@^19.3.1, dotenv, express (+2 more)

### Community 20 - "交接：AI for Pets 參賽（PawNote）"
Cohesion: 0.29
Nodes (6): 不能違反的規則, 交接：AI for Pets 參賽（PawNote）, 已定案的決定, 目前狀態, 目標與期限, 開工指令

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Note.tsx` to `package.json`, `dependencies`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.10541310541310542 - nodes in this community are weakly interconnected._
- **Why does `dotenv` connect `dependencies` to `package.json`, `index.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13 - nodes in this community are weakly interconnected._
- **Why does `express` connect `dependencies` to `package.json`, `index.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `Note.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13963963963963963 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._