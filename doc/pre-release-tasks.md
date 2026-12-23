# KoeNote LP 公開前修正 作業記録

作成: 2026-12-23
対象: `D:\work\koe-note-lp`（Zola 静的サイト）→ 公開先 `https://iwabuchi404.github.io/koe-note-lp`（サブパス）

## 前提確認・実態調査

- `gh release view` による GitHub Releases（iwabuchi404/koe-note）実態:
  - **v1.0.0（最新）**: 公開日 `2026-12-20`、配布物 `KoeNote-1.0.0-portable.exe`（インストール不要・約 212MB）
  - **v0.1.0**: 公開日 `2025-10-04`、配布物 `koeNote-v0.1.exe`

## 変更ファイル一覧

### 設定・インフラ
- **config.toml**: `tagline` / `description` / `latest_version` / `download_size` 更新。`download_win_url` を v1.0.0 の portable exe 直リンクに一本化
- **site-config.yml**: `home` から重複していた `download_label` / `download_win_url` / `download_note` フィールドを削除

### コンテンツ（Markdown）
- **content/_index.md**: `extra` のダウンロードフィールドを整理（`hero_image` のみ残す）
- **content/releases/v1-0-0.md**: 新規作成（v1.0.0 のリリースノート）
- **content/releases/v0-1-0.md**: 日付を 2025-10-04 に修正、DL URL・内容を v0.1 実態に修正
- **content/faq/smartscreen.md**: 内部リンクを `@/guides/getting-started.md` に修正
- **content/faq/system-requirements.md**: 内部リンクを `@/releases/_index.md` に修正
- **content/guides/getting-started.md**: 配布形式説明を portable exe に修正、モデル一覧表を追加

### テンプレート・スタイル
- **templates/base.html**: og:title / og:description を各ページのタイトル・説明文に対応。フッタータグラインを一本化。モバイル用「使い方」リンク追加
- **templates/index.html**: モデル説明の矛盾修正（A4）。末尾 CTA 説明文修正（A5）。ダウンロードボタン下の補足にバージョンとサイズ追加（B1）。見出し折り返し対策（B2・B3）。hero_image の get_url 化（B6）
- **templates/404.html**: 新規作成（B9）
- **static/css/style.css**: コントラスト改善（B4）。モバイルナビリンク表示制御（B8）
  - ※B5（フッター下部の罫線）は当初「確認のみ」で実質未対応だった。後述の「追加修正（4件）」で `.footer-bottom` から `.footer-bottom p` へ `border-top` / `padding-top` を移す本来の修正を実施済み

## 完了条件の確認結果

### 1. 一時フォルダへの zola build
- コマンド: `zola build -o C:/Users/yuuri/AppData/Local/Temp/koe-lp-test`
- 結果: **成功**（エラーなし、13 ページ生成）

### 2. 絶対パスリンクの検査（href="/ や src="/）
- 検査: 出力 HTML 内で `href="/` または `src="/` で始まるリンクを grep
- 結果: **なし**（すべてサブパス付きのフル URL または相対パス）

### 3. 禁止文言の検査
- 「ZIP / インストーラー」: **なし**
- 「AI と往復できる」: **なし**

### 4. ダウンロード URL の有効性（HEAD）
- URL: `https://github.com/iwabuchi404/koe-note/releases/download/v1.0.0/KoeNote-1.0.0-portable.exe`
- 結果: **200 OK**（302 → 200 で有効）

### 5. コンテンツ確認
- リリース一覧で **v1.0.0 が先頭** に表示されることを確認（`releases/index.html` の `<h2>` 順）
- ガイド内に `KoeNote-1.0.0-portable.exe` の記載あり
- OG メタがページ個別に反映されていることを確認（例: ガイドページでは「初回セットアップと起動ガイド | KoeNote」）

## 未対応事項

- ~~PC 幅と 375px 幅での表示確認~~ → 後述の「追加修正（4件）」で 320/360/375/640/1280px の実表示検証を実施済み
- **ヒーローの黒いパネル差し替え・og:image 作成**: スクリーンショットの用意が必要（対象外として保留）
- **GitHub Pages へのデプロイ**: コミット・プッシュはユーザーが実施（対象外）

## 次のアクション（推奨）

1. `zola serve` でローカルプレビューを開き、PC 幅（960px 以上）と 375px 幅で以下を目視確認:
   - リリース一覧の並び順（v1.0.0 が上）
   - ヘッダーのモバイルナビ（「使い方」が残るか）
   - 末尾 CTA の見出し改行
   - FAQ のデフォルト展開とアニメーション
2. 確認後、`doc/` を含む変更をコミットして `main` にプッシュ
3. GitHub Pages の設定（Settings > Pages > Source: GitHub Actions または gh-pages ブランチ）を確認し公開

---

# 追加修正（4件） 作業記録

実施: 2026-12-23（前回分に続く追加分）

## 変更内容

### 1. スマホヘッダーの崩れ（static/css/style.css）
- `.mobile-nav-link` に `white-space: nowrap` / `flex-shrink: 0` を付与（指示通り）
- 640px 以下で `.header-inner` の `gap` を 10px に、`.mobile-nav-link` の左右 padding を 4px に縮小（指示通り）
- 360px 未満（`@media (max-width: 359.98px)`）で `.header-actions`（ダウンロードボタン）を非表示化（指示通り）
- **追加で判明・対応した問題**: 幅 320px のトップページで横スクロール（16px）が発生していた。原因はヒーローのダウンロードボタン（`white-space: nowrap` + padding で内在最小幅 316px）がコンテンツ幅（280px）を超え、グリッドトラック（`1fr` = `minmax(auto, 1fr)` の auto 最小幅）ごと押し広げていたため。以下で解消:
  - 960px 以下の単一カラム化を `grid-template-columns: minmax(0, 1fr)` に変更（`.hero-grid` / `.editorial-row` / `.specs-faq-grid`）
  - 640px 以下で `.hero-cta .btn` と `.cta-actions .btn` に `white-space: normal` / `line-height: 1.45` を付与（収まらない場合は折り返す保険）
  - 360px 未満ではボタンを `font-size: 0.9375rem`・左右 padding 16px に縮小し、アイコン（svg）を非表示化 → 320px でも 1 行表示を実現
  - ※末尾 CTA 帯のボタンも同じ nowrap 構造でコンテナを 10px 超過していた（視覚的な破綻）ため、同じ対応を適用。指示文面にはないが、完了条件「横スクロールが出ないこと」「各幅での表示確認」の範囲内の修正として実施

### 2. トップページの og:title（templates/index.html）
- `og_title` ブロックを上書きし `<title>` と同じ「KoeNote — 完全ローカル・無料の文字起こしアプリ」に変更
- 下層ページは従来通り「ページタイトル | KoeNote」（変更なし）

### 3. フッター下部の罫線（static/css/style.css）
- `border-top` / `padding-top` を `.footer-bottom` から `.footer-bottom p` へ移動
- 罫線の両端が本文の左右端に揃うことを 320px / 1280px のスクリーンショットで目視確認

### 4. config.toml の tagline
- `完全ローカル・無料の文字起こしアプリ` に変更

## 完了条件の確認結果

### zola build
- `zola build -o <一時フォルダ>`: **成功**（13 ページ生成、エラーなし）

### ブラウザ実表示確認（puppeteer-core + システム Edge による自動検証）
- 幅: 320 / 360 / 375 / 640 / 1280px × ページ: `/` `/guides/getting-started/` `/faq/` `/releases/` `/privacy/` の全 25 パターンで計測
- **横スクロール: 全パターンでなし**（`scrollWidth == innerWidth`）
- **「使い方」リンク**: 320〜640px で 1 行表示（高さ 33px で一定・折り返しなし）、ヘッダー内に収まる
- **ヘッダーのダウンロードボタン**: 320px では非表示、360px 以上では表示（仕様通り）
- **og:title**: トップ = 「KoeNote — 完全ローカル・無料の文字起こしアプリ」、下層 = 「ページタイトル | KoeNote」を出力 HTML で確認
- スクリーンショット目視確認: ヒーローのボタンは 320px でも 1 行・コンテナ端に揃う。末尾 CTA 帯のボタンも両端が揃う。フッター罫線は本文幅に揃う

## 気づいた点（未対応・判断保留）
- 320〜375px でヒーロー上部のキッカー文「Windows 無料デスクトップアプリ・オープンソース」が「オープン/ソース」の語中で折り返される（flex 内テキストの自然な折り返しのため）。横スクロールや崩れではないが、語の途中で切れる。対応する場合は文言の見直しか `word-break` 調整が必要

---

# v1.0.2 対応 作業記録

実施: 2026-12-23（v1.0.2 リリース公開に伴う LP 更新）

## 変更内容

1. **config.toml**: `download_win_url` を v1.0.2 の portable exe 直リンクに、`latest_version` を `v1.0.2` に変更。あわせて `download_size` を `約 212MB` → `約 153MB` に更新（指示 2 の容量削減の事実に整合させるため）
2. **content/releases/v1-0-2.md**: 新規作成。speech.cpp 一本化（Whisper 系・KLab-ASR 終了）/ 容量削減（212→153MB）/ 設定の「第三者ライセンス」/ Whisper 系利用者はモデル選び直しが必要、を記載
3. **content/faq/models.md**: `Kotoba-Whisper v2.0` を一覧から除去。かんたん設定表の直後に「個人でも仕事でも無料。かんたん設定の 3 モデルは、いずれも商用利用できるライセンスです。」を追加（「すべてのモデルが商用可」とは書いていない）
4. **content/privacy.md**: 本体が MIT ライセンスであること、第三者ライセンスはアプリ設定画面「一般」タブの「第三者ライセンス」から確認できることを追記
5. **content/guides/getting-started.md**: ファイル名を `KoeNote-1.0.2-portable.exe` に更新
6. **content/faq/smartscreen.md**: 「初回は起動に時間がかかることがあります」を追記（配置判断: 初回起動時の注意事項として SmartScreen の回答内に記載。独立した FAQ 項目にしたい場合は移動可能）
7. **content/releases/v1-0-0.md**: `download_win_url` のみ除去。本文（Whisper の記述を含む）は当時の記録として未変更。v0.1.0 も同様に未変更

## 確認結果

- ダウンロード URL（`.../download/v1.0.2/KoeNote-1.0.2-portable.exe`）: HEAD で **200 OK**
- `zola build`: **成功**（14 ページ生成、エラーなし）
- 出力 HTML 確認: リリース一覧は v1.0.2 → v1.0.0 → v0.1.0 の順。v1.0.0 はボタンなし・v1.0.2/v0.1.0 はボタンあり。トップの補足は `v1.0.2 · 約 153MB`、v1.0.0 直リンクと `212MB` の記載はトップから消滅
- ブラウザ実表示: 1280px / 375px でリリース一覧を確認。v1.0.0 はボタンなしでも表示崩れなし。375px で横スクロールなし

---

# v1.0.1 追加・過去版リンク整理・Pages ワークフロー 作業記録

実施: 2026-12-23

## 変更内容

1. **content/releases/v0-1-0.md**: `download_win_url` を除去（本文は未変更）
2. **content/releases/v1-0-1.md**: 新規作成。GitHub の v1.0.1 リリースノート（ノートペイン整理・ライブ画面調整・ドキュメント更新）を短くまとめた。ダウンロードボタンなし
   - **同日ソート対策**: v1.0.2 と同日（2026-12-23）のため、両方の `date` を GitHub の公開時刻つき datetime（v1.0.1 = `2026-12-23T08:45:06Z`、v1.0.2 = `2026-12-23T16:00:19Z`）に変更し、降順で v1.0.2 が先に来るようにした。表示は従来通り `%Y-%m-%d`
3. **.github/workflows/deploy.yml**: 新規作成。main プッシュ（および手動 dispatch）で Zola ビルド → GitHub Pages 公開。Zola はローカルと同じ `0.23.6` を固定（`getzola/zola` v0.23.6 の linux バイナリを curl で取得。アセット名 `zola-v0.23.6-x86_64-unknown-linux-gnu.tar.gz` の存在は確認済み）

## 確認結果

- `zola build`: **成功**（15 ページ生成、エラーなし）
- リリース一覧の順序: **v1.0.2 → v1.0.1 → v1.0.0 → v0.1.0**（出力 HTML で確認）。ボタンは v1.0.2 のみ
- ブラウザ実表示: 1280px / 375px でトップ・リリース・FAQ を確認。横スクロールなし、ボタンなしカードの崩れなし
- ワークフロー YAML: パース検証済み（push トリガー = main、build + deploy ジョブ構成）

## 注意・未対応

- ワークフローの実動作はプッシュ後にしか確認できない。公開には GitHub 側で **Settings → Pages → Source を「GitHub Actions」** に設定する必要あり
