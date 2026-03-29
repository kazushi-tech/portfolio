# Portfolio

個人ポートフォリオLP。Stitch 2デザインシステムベースのダークモード専用サイト。

## 技術スタック

| レイヤー | 技術 |
|----------|------|
| Frontend | Vite + React + Tailwind CSS v4 |
| Font | Manrope + Inter + Material Symbols Outlined |
| Deploy | Vercel |
| Design | Stitch 2.0 ダークモード専用 |

## ディレクトリ構成

```
src/
  components/   共通コンポーネント（Layout, SectionReveal, ProjectCard等）
  sections/     各セクションコンポーネント
  data/         プロジェクトデータ
  hooks/        カスタムフック
  index.css     Tailwind v4 ダークテーマ定義
  App.jsx       メインLP構成
  main.jsx      エントリポイント
```

## 標準コマンド

```bash
npm install          # 依存インストール
npm run dev          # 開発サーバー（port 3000）
npm run build        # プロダクションビルド
npm run lint         # ESLint
```

## デザインシステム

- **配色:** #1a1c1e ベース、Gold (#D4A843) アクセント、#000000禁止
- **フォント:** Manrope（見出し）+ Inter（本文）
- **カード:** border-radius 12px、ゴーストボーダー、トーナルレイヤリング
- **モード:** ダークモード固定
