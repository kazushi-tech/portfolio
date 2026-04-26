# Stitch 2 プロンプト — ポートフォリオサイト リデザイン

motionsites.ai の出力品質を参考にした、セクション別のStitch 2プロンプト集。
**注意:** アニメーションは控えめに。過度なモーションは見づらさにつながるため、hover時の微細な変化とスクロール時のフェードインのみに限定する。

---

## 共通デザイン指示（全プロンプトの冒頭に付与）

```
あなたはポートフォリオWebサイトのセクションをHTML/CSSで生成するデザインエキスパートです。

【全体の方向性】
- motionsites.ai のようなプレミアム感のあるダークモードポートフォリオ
- 暗すぎない温かみのあるダーク。純黒(#000000)は禁止
- ゴールドは「ラベル」と「CTAボタン」のみに限定使用。テキストやボーダーまで黄金色にしない
- 画像を効果的に使い、視覚的な豊かさを出す
- アニメーションは最小限（hover時の微細な変化のみ。派手なパララックスや連続アニメーションは禁止）

【カラーパレット】
- Background (base): #111113（わずかに温かみのあるほぼ黒）
- Surface (cards): #1a1b1f（カード背景。ベースとの差を明確に）
- Surface Elevated: #222328（浮き上がるカード、ホバー時）
- Surface Subtle: #16171a（セクション区切り用の微妙な差）
- Text Primary: #f0f0f2（ほぼ白。高コントラスト）
- Text Secondary: #8b8d98（灰色系。説明文に使用）
- Text Tertiary: #5c5e6a（フッター等の控えめテキスト）
- Accent Gold: #c9a44a（CTAボタンとラベルのみに使用）
- Accent Gold Hover: #ddb85c
- Border Subtle: rgba(255, 255, 255, 0.06)（カードの微かなボーダー）
- Gradient Glow: radial-gradient(ellipse at 50% 0%, rgba(201,164,74,0.08) 0%, transparent 60%)（Hero等で使う微かなグロー）

【タイポグラフィ】
- 見出し（Display/Headline）: font-family: 'Inter', sans-serif; font-weight: 600-700
- 本文: font-family: 'Inter', sans-serif; font-weight: 400; line-height: 1.7
- ラベル: font-family: 'Inter', sans-serif; font-weight: 500; font-size: 0.75rem; letter-spacing: 0.08em; text-transform: uppercase; color: #c9a44a
- Display: font-size: clamp(2.5rem, 5vw, 3.5rem); font-weight: 700; line-height: 1.15; letter-spacing: -0.03em; color: #f0f0f2
- Headline: font-size: 1.75rem; font-weight: 600; color: #f0f0f2
- Body: font-size: 1rem; color: #8b8d98

【コンポーネントルール】
- カード border-radius: 16px
- ボタン border-radius: 12px
- チップ/バッジ: border-radius: 9999px (pill)
- カードボーダー: 1px solid rgba(255,255,255,0.06)（微かに見える程度）
- カード影: なし（通常時）。ホバー時のみ: 0 8px 32px rgba(0,0,0,0.4)
- セクション区切りは背景色の微妙な変化で表現。1pxの線は使わない
- 最小タッチターゲット: 44px
- 画像には必ず border-radius: 16px と overflow: hidden を適用
- レスポンシブ: 768px以下でスタックレイアウトに変更

【禁止事項】
- #000000 の使用
- ゴールドをテキスト全体やボーダーに多用すること
- 派手なアニメーション（パララックス、3D変形、連続回転等）
- 1pxの水平線でセクションを区切ること
- 影の多用（ホバー時以外は影なし）
```

---

## 1. Hero Section

```
【セクション: Hero Section — ポートフォリオ】

全画面高さのヒーローセクションを生成してください。motionsites.aiのような洗練されたプレミアム感を目指します。

【レイアウト】
- min-height: 100vh
- コンテンツは縦方向中央、水平方向は左寄せ
- max-width: 1200px; margin: 0 auto; padding: 0 3rem
- 背景: #111113
- 背景にごく微かなラジアルグラデーショングロー: radial-gradient(ellipse at 30% 50%, rgba(201,164,74,0.06) 0%, transparent 50%) を重ねる。派手にせず、空気感を出す程度

【ヘッダー/ナビ（固定）】
- position: fixed; top: 0; width: 100%; z-index: 50
- 背景: rgba(17,17,19,0.85); backdrop-filter: blur(12px)
- 高さ: 64px
- 左: サイト名「The Atelier」（Inter 600, 1rem, #f0f0f2）
- 右: ナビリンク「PROJECTS」「ABOUT」「CONTACT」（Inter 500, 0.75rem, letter-spacing 0.08em, #8b8d98, ホバーで#f0f0f2）
- 右端: 「Hire Me」ボタン（背景 #c9a44a、テキスト #111113、font-weight 600、border-radius 10px、padding 8px 20px、font-size 0.8rem）

【メインコンテンツ（上から順）】
1. 名前: 「佐藤 健太」（Display サイズ、#f0f0f2）
2. タグライン: 「デジタルプロダクトデザイナー & フルスタック開発者」（font-size: 1.125rem, #8b8d98, margin-top: 1rem）
3. 説明文: 「ユーザー体験を起点に、美しさと機能性を兼ね備えたデジタルプロダクトを構築します。デザインから実装まで、一貫したクオリティで体験を届けます。」（Body, #8b8d98, max-width: 560px, margin-top: 1rem）
4. ボタン群: display: flex; gap: 1rem; margin-top: 2.5rem
   - 「プロジェクトを見る」: 背景 #c9a44a、テキスト #111113、font-weight 600、12px角丸、高さ 48px、padding: 0 2rem。ホバーで背景 #ddb85c
   - 「お問い合わせ」: 背景 transparent、border: 1px solid rgba(255,255,255,0.12)、テキスト #f0f0f2、12px角丸、高さ 48px。ホバーでborder-color: rgba(255,255,255,0.25)

【ページ下部にスクロールヒント（任意）】
- 画面下部中央に小さな下向き矢印アイコン（#5c5e6a, opacity 0.5）

【アニメーション】
- ページロード時にコンテンツ全体がopacity 0→1、400ms ease-out、delay 200ms（CSS @keyframes）
- prefers-reduced-motion では即表示
- それ以外のアニメーションは不要
```

---

## 2. Featured Project（Insight Studio）

```
【セクション: Featured Project — Insight Studio】

最も重要なプロジェクトを大きくショーケースするセクションです。

【レイアウト】
- 背景: #16171a（ベースとの微妙な差でセクションを区切る）
- max-width: 1200px; margin: 0 auto; padding: 6rem 3rem
- 2カラムグリッド: grid-template-columns: 1.2fr 1fr; gap: 4rem; align-items: center
- 768px以下: 1カラム（画像が上）

【左カラム — スクリーンショット】
- ブラウザモックアップ風のフレームに入ったスクリーンショット
- 外枠: background: #1a1b1f; border-radius: 16px; border: 1px solid rgba(255,255,255,0.06); overflow: hidden
- 上部にブラウザバー風の装飾（3つの小さな丸: 直径8px、#333 背景、gap 6px、padding 12px 16px）
- スクリーンショット画像: aspect-ratio: 16/10; object-fit: cover
- 画像がない場合のプレースホルダー: #222328 背景に「Insight Studio」テキスト（Inter 600, #5c5e6a）を中央配置

【右カラム — テキスト】
1. ラベル: 「FEATURED PROJECT」（ラベルスタイル: 0.75rem, #c9a44a, uppercase, letter-spacing 0.08em）
2. タイトル: 「Insight Studio」（Headline サイズ 1.75rem, #f0f0f2, margin-top: 0.75rem）
3. 説明文:「Market Lens AIと考察スタジオを統合した広告運用・競合分析SaaSダッシュボード。AIによるLP分析、広告データ可視化、競合比較を一つのプラットフォームで実現。」（Body, #8b8d98, margin-top: 1rem）
4. 技術バッジ群: display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1.5rem
   - 各バッジ: pill型、background: #222328、border: 1px solid rgba(255,255,255,0.06)、color: #8b8d98、padding: 6px 14px、font-size: 0.8rem
   - 内容: React, Vite, Tailwind CSS, Claude AI, Vercel
5. ボタン群: display: flex; gap: 1rem; margin-top: 2rem
   - 「サイトを見る ↗」: ゴールドCTA（#c9a44a 背景、#111113 テキスト）
   - 「詳細」: ゴーストボタン（transparent、border rgba(255,255,255,0.12)）

【アニメーション】
- ホバー時にカード影が出る程度。それ以外なし。
```

---

## 3. Projects Grid

```
【セクション: Projects Grid — プロジェクト一覧】

プロジェクトをカードグリッドで一覧表示するセクションです。

【レイアウト】
- 背景: #111113
- max-width: 1200px; margin: 0 auto; padding: 6rem 3rem
- ヘッダー行: display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 3rem
  - 左: セクションラベル「PORTFOLIO SELECTION」（ラベルスタイル、#c9a44a）+ タイトル「Projects」（Headline, #f0f0f2, margin-top: 0.5rem）
  - 右:（任意）「View All Archive →」リンク（0.875rem, #8b8d98, ホバーで#f0f0f2）
- グリッド: grid-template-columns: repeat(3, 1fr); gap: 1.5rem
- 1024px以下: repeat(2, 1fr)
- 640px以下: 1fr

【各カード】
- background: #1a1b1f
- border: 1px solid rgba(255,255,255,0.06)
- border-radius: 16px
- overflow: hidden
- cursor: pointer
- transition: box-shadow 300ms ease, transform 300ms ease
- ホバー: box-shadow: 0 8px 32px rgba(0,0,0,0.4); transform: translateY(-2px)

【カード内構造】
1. サムネイル: aspect-ratio: 16/10; overflow: hidden; background: #222328
   - 画像がある場合: object-fit: cover; width: 100%; height: 100%
   - ない場合: プレースホルダーとしてグラデーション背景（例: linear-gradient(135deg, #1e1f24, #2a2b32)）に大きめのプロジェクト名（Inter 600, #3a3b42）を中央配置
2. コンテンツ: padding: 1.5rem
   a. タイトル:「名前診断スタジオ」（Inter 600, 1rem, #f0f0f2）
   b. 説明: 2行でline-clamp。font-size 0.875rem, #8b8d98, margin-top: 0.5rem, line-height: 1.6
   c. 技術バッジ群: flex wrap, gap 6px, margin-top: 1rem
      - 小さめpill: background #222328, color #8b8d98, font-size 0.7rem, padding 4px 10px, border-radius 9999px

【サンプルカード3枚】
1. 名前診断スタジオ:「AIを活用した赤ちゃんの名前診断アプリケーション。姓名判断をベースに、AIが最適な名前を提案。」技術: React, Vite, Tailwind CSS, AI
2. ブログ記事作成スタジオ:「AIを活用したブログ記事作成支援ツール。構成提案から本文生成まで一貫してサポート。」技術: React, Vite, Tailwind CSS, Claude AI
3. 考察作成エージェント:「広告データから自動で考察を生成するAIエージェント。Excel入力からレポート出力まで自動化。」技術: React, Python, Claude AI, Render

【アニメーション】
- ホバー時のみ（shadow + translateY）。スクロールアニメーションは不要。
```

---

## 4. Tech Stack

```
【セクション: Tech Stack — 使用技術】

使用技術をカテゴリ別に整理して表示するセクション。上部にヒーロー的なテキストエリアを設ける。

【レイアウト】
- 背景: #16171a（セクション区切り）
- max-width: 1200px; margin: 0 auto; padding: 6rem 3rem

【上部ヒーローエリア】
- 装飾的な斜めの細い線（45度、#222328、幅1px、高さ120px程度）を左上に配置（任意）
- タイトル: 「The Master's Tools」（Display サイズだがやや小さめ: clamp(1.75rem, 3vw, 2.25rem); font-weight: 700; #f0f0f2）
- 説明: 「A curated selection of technologies and design systems used to craft high-performance digital experiences.」（Body, #8b8d98, max-width: 500px, margin-top: 0.75rem）
- margin-bottom: 3rem

【Tech Stack リスト】
- セクションタイトル: 「Tech Stack」（Headline, #f0f0f2, margin-bottom: 2rem）
- カテゴリごとにグループ化、gap: 2rem

各カテゴリ:
1. カテゴリラベル:（ラベルスタイル: 0.75rem, #c9a44a, uppercase）
2. バッジ群: display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 0.75rem
   - 各バッジ: pill型、background: #1a1b1f、border: 1px solid rgba(255,255,255,0.06)、color: #f0f0f2、padding: 10px 20px、font-size: 0.875rem、font-weight: 500
   - ホバー: border-color: rgba(255,255,255,0.15)

カテゴリ内容:
- FRONTEND: React, Vite, Tailwind CSS, JavaScript
- AI / API: Claude AI, Gemini (画像生成)
- DESIGN: Stitch 2, Figma
- INFRASTRUCTURE: Vercel, GitHub, Render

【下部に3カラムのカード（任意）】
- grid-template-columns: repeat(3, 1fr); gap: 1.5rem; margin-top: 4rem
- 各カード: background #1a1b1f, border-radius 16px, border: 1px solid rgba(255,255,255,0.06), padding: 2rem
  1. アイコン（Material Symbols、20px、#c9a44a）
  2. タイトル（Inter 600, 1rem, #f0f0f2, margin-top: 1rem）
  3. 説明（0.875rem, #8b8d98, margin-top: 0.5rem, line-height: 1.6）
- カード例:
  - 🏗️ Architectural Code:「Building with modular practices to ensure scalability and maintainability.」
  - 🧠 Intelligent UI:「Integrating LLMs and generative agents to create interfaces that anticipate user needs.」
  - 🎨 Editorial Design:「Bridging the gap between static print aesthetics and dynamic digital canvases.」

【アニメーション】
- なし（静的表示）
```

---

## 5. Contact

```
【セクション: Contact — お問い合わせ】

連絡先セクション。左右2カラムで、右側に雰囲気のある写真を配置。

【レイアウト】
- 背景: #111113
- max-width: 1200px; margin: 0 auto; padding: 6rem 3rem

【上部 — 中央揃えのコンタクトエリア】
- text-align: center; max-width: 600px; margin: 0 auto
- タイトル: 「Contact」（Headline, #f0f0f2）
- 説明: 「お気軽にお問い合わせください」（Body, #8b8d98, margin-top: 0.75rem）
- CTAボタン: 「メールを送る」（ゴールドCTA、#c9a44a背景、#111113テキスト、margin-top: 2rem）
- ソーシャルアイコン群: display: flex; justify-content: center; gap: 1rem; margin-top: 1.5rem
  - 各アイコン: 40x40px, background: transparent, border: 1px solid rgba(255,255,255,0.08), border-radius: 10px, color: #8b8d98
  - ホバー: border-color: rgba(255,255,255,0.2), color: #f0f0f2
  - アイコン: mail, description（ブログ）, videocam（動画）, link

【下部 — ロケーションカード（任意）】
- margin-top: 4rem
- 2カラム: 左テキスト、右画像
- 左: ラベル「LOCATION」(#c9a44a) + タイトル「Digital Nomad Base」(Headline) + 説明文 + 「AVAILABLE MON–FRI」（小さいグリーンドット + テキスト）
- 右: 雰囲気のあるワークスペース写真（border-radius: 16px）
- 画像がない場合: #1a1b1f背景のプレースホルダー

【アニメーション】
- なし
```

---

## 6. Footer

```
【セクション: Minimal Footer】

ミニマルで上品なフッター。

【レイアウト】
- 背景: #111113（メイン背景と同じ。上部に1px solid rgba(255,255,255,0.04) の極めて薄いボーダーのみ）
- max-width: 1200px; margin: 0 auto; padding: 2.5rem 3rem
- display: flex; justify-content: space-between; align-items: center
- 768px以下: flex-direction: column; gap: 1rem; text-align: center

【左】
- サイト名「The Atelier」（Inter 500, 0.875rem, #8b8d98）

【中央】
- ナビリンク: 「LINKEDIN」「GITHUB」「DRIBBBLE」（ラベルスタイルだがゴールドではなく #5c5e6a、letter-spacing: 0.08em、gap: 2rem）
- ホバーで #8b8d98

【右】
- コピーライト:「© 2026 The Atelier. Built with precision.」（0.75rem, #5c5e6a）

【アニメーション】
- なし
```

---

## 変更点サマリー（現在のデザインとの差分）

| 項目 | 旧（考察スタジオ風） | 新（motionsites.ai風） |
|------|---------------------|----------------------|
| ベース背景 | #1a1c1e（灰色寄り） | #111113（より深いがblueish-blackではない） |
| カード背景 | #2e3133 | #1a1b1f（ベースとの差を明確に） |
| テキスト色 | #e1e3e4 | #f0f0f2（より白く高コントラスト） |
| ゴールド使用 | 広範囲（テキスト、ボーダー等） | ラベルとCTAボタンのみ |
| ゴールド色 | #D4A843（明るめ） | #c9a44a（やや落ち着いた色味） |
| カード角丸 | 12px | 16px |
| フォント | Manrope + Inter | Inter 統一（シンプル） |
| 画像使用 | なし | ブラウザモック、ワークスペース写真等 |
| ボーダー | rgba(51,53,56,0.15) | rgba(255,255,255,0.06)（より控えめ） |
| アニメーション | スクロールreveal全体 | 初回ロードのみ。ホバーは微細 |
| 全体の印象 | 考察スタジオの延長 | 独立したプレミアムポートフォリオ |
