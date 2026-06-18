# 國營英文刷題系統 — MVP

## 啟動方式

```bash
cd eng-quiz
npm install
npm run dev
```

開啟 http://localhost:3000

## 技術棧

- Next.js 14 (App Router)
- React 18 + TypeScript
- Ant Design 5 (dark theme)
- 純 client-side，無 backend

## 功能

| 路由 | 說明 |
|------|------|
| `/` | Dashboard — 刷題 / 單字 / 進度 |
| `/questions` | 題目列表，可依年度篩選 |
| `/question/[id]` | 刷題頁 — 單字可點擊查詢 |
| `/words` | 單字列表，搜尋 + 頻率排序 |
| `/word/[word]` | 單字詳情 + 出現題目 |
| `/progress` | 各年度學習進度 |

## 資料來源

`src/data/` 中三個 JSON（110–114 年度字彙 & 文法，共 125 題）：
- `questions.json` — 125 題
- `words.json` — 1,235 個唯一單字
- `word_occurrences.json` — 2,739 筆出現紀錄

## 學習紀錄

使用 `localStorage` 儲存已練習題目（key: `eng-quiz-seen`）。
