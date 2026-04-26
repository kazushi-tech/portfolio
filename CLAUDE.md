# Portfolio (Kazushi)

ダークモダン × ミニマルな個人ポートフォリオサイト。
Claude Design + Stitch 2 ワークフローの実戦練習を兼ねて、HTML/CSS/JS バニラで構築。

---

## Tech Stack

| 項目 | 選定 |
|------|------|
| マークアップ | HTML5 (1ページ完結) |
| スタイル | CSS3 (バニラ + CSS Variables、BEM) |
| スクリプト | JavaScript (バニラ、ESModules) |
| アニメーション | GSAP + Lenis (CDN) ※必要範囲のみ |
| デプロイ | Vercel (静的サイト、既存連携継続) |
| フォント | Inter (見出し・本文ともに統一) |

---

## ディレクトリ構成

```
portfolio/
├── index.html              # Hero + Works + About + Contact
├── 404.html                # 簡易404
├── css/
│   ├── reset.css
│   ├── variables.css       # デザイントークン (Dark Modern)
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── animations.css
├── js/
│   ├── app.js              # 初期化・スクロール監視
│   ├── projects.js         # data/projects.json → DOM
│   └── motion.js           # GSAP/Lenis 初期化
├── data/
│   └── projects.json       # ★ 作品台帳 (拡張ポイント)
├── assets/
│   ├── images/
│   │   ├── projects/
│   │   │   ├── insight-studio.png
│   │   │   ├── namae-studio.png
│   │   │   ├── blog-studio.png
│   │   │   └── kousatsu-agent.png
│   │   └── og-image.png
│   └── icons/
├── stitch2/                # Claude Design / Stitch 2 出力置き場
├── plans/                  # プラン管理
├── .claude/                # Skills / 設定
├── vercel.json
└── README.md
```

---

## デザイントークン (確定方針)

| 用途 | 値 |
|------|-----|
| `--bg-base` | `#111113` |
| `--bg-elevated` | `#1a1b1f` |
| `--bg-overlay` | `#222328` |
| `--bg-subtle` | `#16171a` |
| `--fg-primary` | `#f0f0f2` |
| `--fg-secondary` | `#8b8d98` |
| `--fg-muted` | `#5c5e6a` |
| `--accent` | `#c9a44a` (Gold、ラベル / CTA のみ) |
| `--accent-hover` | `#ddb85c` |
| `--border-subtle` | `rgba(255,255,255,0.06)` |

---

## 拡張ポイント

新サービスを追加するときは **`data/projects.json` に1エントリ追加 + スクショ1枚配置** だけで済むよう設計。

- 画像は `assets/images/projects/<id>.png` に 16:10 で配置 (1280x800 推奨)
- `featured: true` を付けるとヒーロー直下のフィーチャー枠に表示

---

## Conventions

- **完全クライアントサイド**: サーバー往復なし
- **アニメーションは控えめ**: ホバーの微変化、ロード時フェード、スクロールリビールに限定
- **#000000 禁止**: `--bg-base` (#111113) を主背景に
- **Gold 多用禁止**: ラベル (`FEATURED PROJECT` 等) と CTA ボタンに限定
- **BEM 命名**: CSS は `.block__element--modifier`
- **アクセシビリティ**: セマンティック HTML、`prefers-reduced-motion` 尊重、最小タッチ 44px

---

## Skills (転用済)

| Skill | 用途 |
|-------|------|
| `codex-review` | マイルストーン品質レビュー |
| `universal-review` | 日常レビュー |
| `ui-design-review` | UI / デザイン / アクセシビリティ総合レビュー (本プロジェクト主力) |
| `deep-research` | 競合ポートフォリオサイトのリサーチ |

---

## Workflow

1. Claude Design でセクション単位の HTML を生成 → `stitch2/claude-design-v*.html` に保存
2. Stitch 2 で仕上げ → `stitch2/<section>-v*/` で案管理
3. ベースを `index.html` + `css/` + `js/` に分割し JSON 駆動化
4. `/ui-design-review` → `/codex-review` で品質確認
5. master 直 push → Vercel 自動デプロイ

---

## ローカル確認

```bash
python -m http.server 8000
# → http://localhost:8000
```
