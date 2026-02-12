# プロジェクト構成案: FIT BASE TOKYO

## ディレクトリ構成
```
/Users/ryouta/FIT BASE TOKYO/
├── index.html          # トップページ
├── about.html          # FIT BASEとは（コンセプト・施設紹介）
├── plan.html           # コース・料金
├── trainer.html        # トレーナー紹介
├── results.html        # ビフォーアフター・お客様の声
├── access.html         # アクセス・体験予約
├── css/
│   └── style.css       # メインスタイルシート（全ページ共通 + 個別スタイル）
├── js/
│   └── script.js       # メインスクリプト（スライダー、アニメーション、共通処理）
└── assets/
    └── images/         # 画像ファイル格納用（生成画像、ダミー画像）
```

## 技術スタック
- **HTML5**: セマンティックなマークアップ、SEO対応
- **CSS3**: 変数管理（Custom Properties）、Flexbox/Gridレイアウト、アニメーション
- **JavaScript**: ES6+、Intersection Observer API（スクロールアニメーション）
- **ライブラリ**: Swiper.js（CDN経由で読み込み）
- **フォント**: Google Fonts (Oswald, Noto Sans JP)
- **アイコン**: FontAwesome（CDN経由）またはSVG

## 実装ステップ
1. **基盤構築**: ディレクトリ作成、共通CSS（変数、リセット、ヘッダー/フッター）の作成
2. **トップページ実装**: `index.html` の構造化とスタイル適用、アニメーション実装
3. **下層ページ実装**: 各サブページのコンテンツ作成
4. **JavaScript実装**: スライダー、スクロール検知、ハンバーガーメニュー動作
5. **画像生成・適用**: 各セクションに必要な高品質な画像を生成し配置
6. **最終調整**: レスポンシブ確認、SEOタグ設定、微調整

この構成で作業を開始します。
