# テスト用のvault（Obsidianの公開方法の比較）

nekote-blog-roadmap の記事「Obsidianノートの公開方法を比較」（#6）の実測に使うvault。Obsidian Publish、Quartz、Nekote Blogの3つで同じノートを公開し、表示と手間を比べる。計測の計画は nekote-blog-roadmap の `roadmap/article-prep/06-obsidian-publishing-comparison.md` の「実測の計画」にある。

このフォルダをObsidianで「保管庫としてフォルダを開く」で開く。

## 構成

```text
obsidian-publishing-test-vault/   ← vault（GitHubのリポジトリ）
├── README.md                     ← このファイル（サイトには出ない）
├── quartz.config.yaml            ← Quartzの設定（既定値から変えた内容だけ）
├── .github/workflows/deploy.yml  ← QuartzでビルドしてGitHub Pagesに公開する
├── scripts/preview.sh            ← Quartzのサイトを手元でプレビューする
├── blog/                         ← 公開する範囲（Nekote BlogとQuartzのコンテンツルート）
│   ├── index.md                  ← QuartzとPublishのトップページ（Nekote Blogは読まない）
│   ├── posts/                    ← 比べるノート
│   │   ├── はじめに.md
│   │   ├── 読書メモ.md
│   │   ├── 旅行の記録.md
│   │   ├── リンクのテスト.md
│   │   ├── 一覧.md
│   │   ├── キャンバス.md
│   │   ├── 構成図.canvas
│   │   ├── 下書き.md             ← 公開しない（draft: true、publish: false）
│   │   └── 長い記事.md
│   └── images/                   ← 画像（Obsidianの添付ファイルの保存先に設定済み）
└── private/                      ← .gitignore で除外（リポジトリにも入れない）
    └── 非公開メモ.md             ← 公開しない（公開する範囲の外）
```

## ノートと見ること

| ノート                  | 入れた要素                                                                                     | 見ること                       |
| ----------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------ |
| はじめに                | 見出し、段落、リスト、チェックリスト、強調、ハイライト、引用、表、コード、数式、Mermaid、コメント `%%` | 基本の表示、日本語のフォント   |
| 読書メモ                | PNG（空白を含むファイル名）、JPEG、幅指定 `![[画像\|300]]`、Markdownの形の画像                  | 画像の表示、幅指定             |
| 旅行の記録              | コールアウト（通常・タイトル付き・折りたたみ2種・入れ子）、脚注、ブロックID                     | コールアウトと脚注の再現       |
| リンクのテスト          | 公開・非公開・存在しないノートへのwikilink、見出しとブロックへのリンク、ノートと見出しの埋め込み | リンクと埋め込みの扱い         |
| 一覧                    | Dataviewのクエリ（LIST、TABLE、タグで絞り込み、インライン）                                     | Dataviewの再現                 |
| キャンバス・構成図      | Canvasのファイルと、ノートへのCanvasの埋め込み                                                 | Canvasの再現                   |
| 下書き                  | `draft: true` と `publish: false`                                                              | 公開しないノートが漏れないか   |
| 長い記事                | 約3,000字、h2・h3の見出し                                                                     | 目次、スマホでの読みやすさ     |

- 公開しないノート（下書き、非公開メモ）には「秘密の合言葉」を書いてある。公開したサイトで合言葉を検索し、見つからないことを確かめる
- ノートの日付（`date`）は2日ずつずらしてある。日付順の一覧になるかを見る
- 画像はテスト用に作った単色の図形（著作権の心配なし）

## 3つの方法での使い方

- **Obsidian Publish：** このvaultをそのまま使う。`blog/` の中のノートと画像を公開に選び、トップページに `blog/index.md` を設定する
- **Quartz：** [Quartz GitHub Action](https://quartz.jzhao.xyz/github-action)（`quartz-community/action@v1`）で公開する。このvaultをそのままGitHubのリポジトリ（`daisuke999/obsidian-publishing-test-vault`）にし、`main` にpushするとActionsが `blog/` をビルドして https://daisuke999.github.io/obsidian-publishing-test-vault/ に公開する。手元にQuartz本体は要らない
  - Quartzのバージョンは `deploy.yml` の `quartz-version` で5.5.0に固定している
  - サイト名は `quartz.config.yaml` の `pageTitle` で「obsidian-publishing-comparison」、言語は `locale` で `ja-JP`（日本語）にしている。書かないと既定値になり、サイト名は「Quartz 5」、検索の入力欄などの表示は英語になる
  - プラグインの設定は、既定値と違うものだけを書いている（見出しとリストの折りたたみ、トップページの「最近の記事」）。テーマやExcalidrawを入れていたときの設定は `docs/archive/quartz-settings-2026-12-22/` に残してある
  - `private/` は `.gitignore` で除外しているので、リポジトリにもサイトにも入らない。`README.md` と `.obsidian/` はリポジトリには入るが、`blog/` の外なのでサイトには出ない
  - `blog/posts/下書き.md` はリポジトリには入る（公開リポジトリなのでGitHub上では読める）が、`draft: true` でサイトからは外れる
  - 普通の `git add`・`git commit`・`git push` で更新する（`npx quartz sync` は使わない）
  - 手元でプレビューするには `./scripts/preview.sh` を実行し、http://localhost:8080/ を開く（止めるときは `Ctrl + C`）。`deploy.yml` の `quartz-version` と同じQuartzを `.quartz-preview/`（`.gitignore` で除外。約360MB）にダウンロードして、Actionsと同じように `blog/` をビルドする。ファイルを保存すると自動で作り直される。表示されるのは手元のファイルの状態で、公開中のサイトとは限らない。Node.js 22.22以降が必要
- **Nekote Blog：** プラグインで接続し、コンテンツルートに `blog` を選ぶ。`posts/` のノートが記事になる

## 事前の準備

- Obsidianのコミュニティプラグイン「Dataview」を入れて有効にする（Obsidianでの見え方を基準にするため）
- 一覧（Dataview）のクエリは、`blog/posts` のパスを前提にしている。Quartzでは `blog/` がコンテンツのルートになりパスが変わるため、表示が変わることも記録の対象
