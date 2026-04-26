# Portfolio — Kazushi

ダークモダン × ミニマルな個人ポートフォリオサイト。
HTML / CSS / JavaScript バニラで構築し、Vercel に静的デプロイする。

> Claude Design + Stitch 2 ワークフロー実戦練習を兼ねたプロジェクト。

---

## 構成

```
portfolio/
├── index.html              # 1 ページ完結 (Hero + Featured + Works + About + Contact)
├── css/                    # reset / variables / base / layout / components / animations
├── js/                     # app / projects (JSON 駆動) / motion (Lenis + split text + magnetic)
├── data/projects.json      # ★ 作品台帳 — 新サービスはここに 1 エントリ追加
├── assets/images/projects/ # 各プロジェクトのスクリーンショット (16:10 推奨)
├── stitch2/                # Claude Design 出力ベース (.gitignore で大容量ファイル除外)
├── plans/                  # プラン管理
└── vercel.json             # 静的サイト + CSP/セキュリティヘッダー
```

詳細は [`CLAUDE.md`](./CLAUDE.md) を参照。

---

## ローカル起動

```bash
python -m http.server 8000 --directory .
# http://localhost:8000
```

ビルド工程ゼロ。`fetch('data/projects.json')` を使うため `file://` 直接開きは不可。

---

## デプロイ

`master` ブランチへ push すると Vercel が自動デプロイする。
既存の `.vercel/project.json` を流用し、新規プロジェクト作成は不要。

---

## 作品の追加方法 (拡張ポイント)

1. `data/projects.json` に 1 エントリ追加
   ```json
   {
     "id": "new-project",
     "name": "New Project",
     "tagline": "...",
     "description": "...",
     "category": "Web Service",
     "year": 2026,
     "url": "https://...",
     "github": null,
     "tech": ["..."],
     "screenshot": "assets/images/projects/new-project.png",
     "featured": false
   }
   ```
2. `assets/images/projects/<id>.png` (1280×800 推奨) を配置
3. push して終わり

`featured: true` を付けるとヒーロー直下のフィーチャー枠に表示される (1 件のみ)。

---

## TODO (push 後に手動差し替え)

| 項目 | 場所 | 内容 |
|------|------|------|
| Insight Studio スクショ | `assets/images/projects/insight-studio.png` | 現状はログイン画面 (BASIC 認証必須のため Headless で取得不可)。本番ダッシュボードのスクショに差し替え予定 |
| X (Twitter) リンク | `index.html` の Contact セクション | アカウント URL 確定後にコメントアウト中の SVG を有効化 |
| `<link rel="canonical">` | `index.html` `<head>` | Vercel デプロイ URL もしくは独自ドメイン確定後に設定 |
| `hello@kazushi.dev` | `index.html` Contact CTA | 実メールアドレスに差し替え (もしくは独自ドメイン取得後) |
| Blog Studio / Kousatsu Agent スクショ | `assets/images/projects/blog-studio.png` / `kousatsu-agent.png` | 暫定プレースホルダー画像。実画面のスクショに差し替え予定 |

---

## 技術選定

| レイヤー | 採用 |
|----------|------|
| マークアップ | HTML5 |
| スタイル | CSS3 (Variables, BEM) |
| スクリプト | JavaScript (バニラ、ESM 不使用) |
| 滑らかスクロール | [Lenis](https://github.com/darkroomengineering/lenis) (CDN) |
| フォント | Inter + Noto Sans JP (Google Fonts) |
| デプロイ | Vercel (Static) |

---

## ライセンス

(私的なポートフォリオのため未定。コードは参考にしてもらう前提でも問題ありません。)
