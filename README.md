# portfolio-site

建築学生が自分を紹介するためのポートフォリオサイト。使い回せるフォーマット／テンプレートを作ることも目的。

- 見る人：大人（教授・就職先・コンペ審査員など）
- 必須：引きつけるアニメーション（ただし作品を邪魔しない）
- 進め方：要件定義 → 手順書 → 実行（VMで開発 → GitHubに公開 → 自分のPCの Orca Bots で自動運用）

## リポジトリ（指定済み）

- ローカル：`~/workspace/portfolio-site/`（main ブランチ）
- GitHub：`shkeepzumi-afk/architecture-portfolio`（公開）
  - 名前の理由：後で整理しやすいよう、プロジェクトが分かる名前にした。`portfolio-site` だと他のポートフォリオと区別がつかないため。ローカルのフォルダ名は変えていない。
  - サイト本体（骨格・デザイン・ダークモードまで）とドキュメント12ファイルは push 済み（2026-12-12、GitHub commit `af00d33`）。要件定義書のPDF（バイナリ）だけは GitHub に未反映。

## ドキュメント

- `docs/requirements.md` — 要件定義書（v1.2・PDF が正本）
- `docs/template-guide.md` — テンプレートの使い方（別の建築学生が差し替える場所・公開前チェック）
- `docs/procedure.md` — 手順書（v1.2：GitHub連携 → リモート作成・push → Claude Code + Orca → Bots 3体 → 実装 → 公開）
- `docs/orca-bots.md` — Orca Bots 3体（作成・レビュー・git管理）の指示文下書き

## 状態（2026-12-12）

- [x] 建築家サイトの調査（チャット＋NotebookLM「建築家ポートフォリオサイト調査」）
- [x] 要件定義書 v1.2 を作成（PDF 全8ページ、VM・Google Drive・ローカルリポジトリに保存）
- [x] 手順書 v1.2 を作成（要件定義書 v1.2 と現在の状態に合わせて更新）
- [x] GitHub 連携の認証が完了（残り：アカウント所有者／組織管理者が Muse が使えるリポジトリを選ぶ）
- [x] ローカル git リポジトリを作成（main、commit `601608c`）
- [x] GitHubで `shkeepzumi-afk/architecture-portfolio`（公開）を作り、Muse が使えるリポジトリとして選んだ。docs（テキスト4件）を push 済み（GitHub commit `0658c38`）。PDF は GitHub に未反映
- [x] Issueで依頼する流れを決定（2026-12-09）。最初のIssue #1「サイトの骨格を作る（シングルページ・仮コンテンツ）」を作成済み。手順書（`docs/procedure.md` §5-C）に記録し、GitHubへ2回目のpush（コミット `03a1cbf`）で反映済み
- [x] 手順書 §0 の未決事項 4つを暫定決定（佐藤 優斗／宮城工業大学建築学部／シングルページ／デザインは kinako にお任せ／公開先は GitHub Pages（暫定））。変更しやすい形で決めた（設定ファイル集約・CSS 変数・セクション分割）
- [x] 自分のWindows PCに Claude Code を導入してログイン（2026-12-12、2.1.346。Git 2.56.1.windows.2・Node.js v22.18.0 は導入済みだった）
- [ ] 自分のWindows PCに Orca を導入してプロジェクト（cloneしたリポジトリ）を追加
- [ ] Orca Bots 3体を作成
- [x] サイト骨格を VM で作成（シングルページ・アニメーション・PDFボタン。Issue #1 の内容は実装済み）
- [x] 画像表示（作品・表紙・顔写真）と使用ソフト表示、PDF未設置時の「準備中」表示を実装
- [x] デザイン（明朝の名前・縦書き・図面グリッド・朱の印）とダークモード（OS追従＋切替）を実装し、セルフチェック済み
- [x] テンプレートの使い方（`docs/template-guide.md`）を作成
- [x] サイト本体とドキュメント12ファイルを GitHub へ push（2026-12-12、commit `af00d33`。要件定義書PDFのみ未反映）
- [ ] Issue #1 を完了として閉じる（骨格は実装・push済みのため、作成ボットに作り直させない。Issue監視を有効にする前に閉じること）
- [ ] 作品素材・顔写真・表紙画像・連絡先メール・ダウンロード用PDF（素材は後から本人からもらう）
- [ ] GitHub Pages で公開
