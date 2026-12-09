# portfolio-site

建築学生が自分を紹介するためのポートフォリオサイト。使い回せるフォーマット／テンプレートを作ることも目的。

- 見る人：大人（教授・就職先・コンペ審査員など）
- 必須：引きつけるアニメーション（ただし作品を邪魔しない）
- 進め方：要件定義 → 手順書 → 実行（VMで開発 → GitHubに公開 → 自分のPCの Orca Bots で自動運用）

## リポジトリ（指定済み）

- ローカル：`~/workspace/portfolio-site/`（main ブランチ）
- GitHub（予定）：`shkeepzumi-afk/architecture-portfolio`
  - 名前の理由：後で整理しやすいよう、プロジェクトが分かる名前にした。`portfolio-site` だと他のポートフォリオと区別がつかないため。ローカルのフォルダ名は変えていない。
  - まだ GitHub には作っていない。公開・非公開を決めてから作成し、リモートとしてつなぐ。

## ドキュメント

- `docs/requirements.md` — 要件定義書（v1.1・PDF が正本）
- `docs/procedure.md` — 手順書（v1.2：GitHub連携 → リモート作成・push → Claude Code + Orca → Bots 3体 → 実装 → 公開）
- `docs/orca-bots.md` — Orca Bots 3体（作成・レビュー・git管理）の指示文下書き

## 状態（2026-12-09）

- [x] 建築家サイトの調査（チャット＋NotebookLM「建築家ポートフォリオサイト調査」）
- [x] 要件定義書 v1.1 を作成（PDF 全8ページ、VM・Google Drive・ローカルリポジトリに保存）
- [x] 手順書 v1.1 を作成（要件定義書 v1.1 と現在の状態に合わせて更新）
- [x] GitHub 連携の認証が完了（残り：アカウント所有者／組織管理者が Muse が使えるリポジトリを選ぶ）
- [x] ローカル git リポジトリを作成（main、commit `601608c`）
- [x] GitHubで `shkeepzumi-afk/architecture-portfolio`（公開）を作り、Muse が使えるリポジトリとして選んだ。docs（テキスト4件）を push 済み（GitHub commit `0658c38`）。PDF は GitHub に未反映
- [x] 手順書 §0 の未決事項 4つを暫定決定（佐藤 優斗／宮城工業大学建築学部／シングルページ／デザインは kinako にお任せ／公開先は GitHub Pages（暫定））。変更しやすい形で決めた（設定ファイル集約・CSS 変数・セクション分割）
- [ ] 自分のPCに Claude Code + Orca を導入
- [ ] Orca Bots 3体を作成
- [ ] 実装・公開
