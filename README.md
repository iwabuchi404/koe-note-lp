# KoeNote 公式サイト / LP

ローカル完結の録音・文字起こし・AI 連携アプリ **KoeNote** の紹介サイト（LP・使い方ガイド・FAQ・リリース情報）のリポジトリです。

[Zola](https://www.getzola.org/) ベースの静的サイトとして構築し、[Fubako](https://github.com/iwabuchi404/Fubako) でコンテンツ更新・画像管理・GitHub Pages デプロイを行う想定です。

## 関連リポジトリ

- **KoeNote 本体**: https://github.com/iwabuchi404/koe-note
- **サイト管理 CMS（Fubako）**: https://github.com/iwabuchi404/Fubako

## ドキュメント

- [doc/site-plan.md](doc/site-plan.md) — 一般公開に向けた全体プラン、サイト構成、`site-config.yml` 設計案、トップページ構成案

## 運用フロー（構築後）

1. Fubako でこのリポジトリ（`koe-note-lp`）を開く
2. 使い方ガイド・FAQ・リリースノート・スクリーンショットを GUI で編集し、ライブプレビューで確認
3. Fubako から Commit / Push → GitHub Pages へ自動デプロイ
