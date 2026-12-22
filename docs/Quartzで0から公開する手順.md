---
title: ObsidianのvaultをQuartzで0から公開する手順
date: 2026-12-22
tags: [資料, Quartz]
---

# ObsidianのvaultをQuartzで0から公開する手順

Obsidianのvaultがすでにある状態から、Quartz GitHub Actionを使ってGitHub Pagesに公開するまでの手順です。nekote-blog-roadmap の比較記事を書くときの参考資料としてまとめています。

このvaultは、別の方式で作ったサイト（quartz-test）から設定を引き継いで公開しました。この資料では引き継ぎの作業を除き、**初めて公開する人に必要な作業だけ**を順番に並べています。しくみの説明は [[Quartzで公開するしくみ]] にあります。

> [!summary] ひとことで言うと
> vaultに**ファイルを3つ足して**、GitHubに**リポジトリを作り**、GitHub Pagesを**オンにして**、**送る（push）**だけです。
> パソコンにQuartzやNode.jsを入れる必要はありません。送ってから1分ほどで公開されます。

| 項目 | 内容 |
| --- | --- |
| 確認した日 | 2026-12-22 |
| 環境 | macOS、Quartz 5.5.0、`quartz-community/action@v1` |
| 確かめ方 | ①このvaultを公開したときの操作の記録（2026-12-17）、②この資料の設定ファイルを使った手元でのビルド、③公式ドキュメント |
| 確かめていないこと | 新しいGitHubアカウントで、最初から最後まで通して行うこと（[9章](#9-まだ確かめていないこと)） |

## 1. 全体の流れ

```mermaid
flowchart LR
  A["準備<br/>公開する範囲を決める"] --> B["手順1〜4<br/>vaultにファイルを置く"]
  B --> C["手順5〜6<br/>GitHubに<br/>リポジトリを作る"]
  C --> D["手順7<br/>GitHub Pagesを<br/>オンにする"]
  D --> E["手順8<br/>送る（push）"]
  E --> F["手順9<br/>サイトを確認する"]
```

## 2. 始める前に

### 用意するもの

| もの | 使いみち |
| --- | --- |
| GitHubのアカウント | ノートの保管と、サイトの公開 |
| Git | ノートをGitHubに送る |
| GitHub CLI（`gh`） | ログインと、リポジトリの作成。ブラウザの画面でも代わりにできる |
| テキストエディタ（VS Codeなど） | 設定ファイルを作る。`.` で始まるファイルやフォルダはObsidianに表示されないため、Obsidianでは作れない |

### 決めること

**1. 公開するフォルダ**

公開するノートを、vaultの中の1つのフォルダにまとめます。この資料では `blog/` とします。画像も同じフォルダの中に入れます。

vault全体を公開する設定（`directory: .`）もありますが、`README.md` や設定ファイル（`quartz.config.yaml`）までサイトに出ることを手元のビルドで確かめました。フォルダを分けるほうが安全です。

**2. リポジトリの名前**

サイトのURLになります。

```text
https://<GitHubのユーザー名>.github.io/<リポジトリの名前>/
```

**3. GitHubに送らないもの**

> [!warning] 無料プランでは、送ったファイルを誰でも読める
> GitHubの無料プランでGitHub Pagesを使うには、リポジトリを公開（Public）にする必要があります。サイトに出ない下書きやフォルダも、リポジトリに入っていればGitHub上で誰でも読めます。
> **見せたくないものは、最初のコミットより前に `.gitignore` で外します。** 一度送ったファイルは、後から消しても変更の履歴に残ります。

## 3. vaultにファイルを置く（手順1〜4）

できあがりの形です。★が、この手順で足すファイルです。

```text
my-vault/                         ← vault
├── .github/workflows/deploy.yml  ← ★ 自動で公開するための手順書
├── .gitignore                    ← ★ GitHubに送らないものの一覧
├── quartz.config.yaml            ← ★ サイト名や言語などの設定
├── blog/                         ← 公開するフォルダ
│   ├── index.md                  ← トップページ（なければ作る）
│   ├── posts/
│   └── images/
└── private/                      ← 公開しないノート（送らない）
```

### 手順1：トップページを作る

`blog/index.md` を作ります。これはObsidianで作れます。

```markdown
---
title: ようこそ
---

このサイトの紹介文を書きます。
```

このファイルがないと、サイトのトップページが作られず、開いたときに404（ページが見つからない）になります。

### 手順2：`.gitignore` を作る

vaultの直下に置きます。

```text
# 公開しないノート
private/

# Obsidianの設定
.obsidian/

# macOSが作るファイル
.DS_Store
```

- `private/` は、自分のvaultの公開しないフォルダの名前に変えます。複数あれば1行ずつ書きます
- `.obsidian/` には、プラグインの設定が入っています。APIキーなどを設定ファイルに保存するプラグインもあるので、丸ごと外すのが安全です。サイトの表示には影響しません

### 手順3：`quartz.config.yaml` を作る

vaultの直下に置きます。`pageTitle` と `baseUrl` を自分のものに変えます。

```yaml
extends: default
configuration:
  pageTitle: わたしのノート
  locale: ja-JP
  baseUrl: <ユーザー名>.github.io/<リポジトリの名前>
```

| 行 | 意味 |
| --- | --- |
| `extends: default` | 書いていない項目は、Quartzの初期の設定を使う |
| `pageTitle` | サイト名 |
| `locale: ja-JP` | 検索欄などの表示を日本語にする |
| `baseUrl` | サイトのURL。`https://` は付けない。サイトマップやSNSで共有したときの情報に使われる |

このファイルは省略もできますが、サイト名と言語が次のようになります（手元のビルドで確認）。

| `quartz.config.yaml` | サイト名 | 検索欄などの言語 |
| --- | --- | --- |
| 置かない | リポジトリの名前 | 英語 |
| 置くが、`pageTitle` と `locale` を書かない | Quartz 5 | 英語 |
| 上の例のように書く | 書いた名前 | 日本語 |

### 手順4：`deploy.yml` を作る

`.github/workflows/` というフォルダを作り、その中に `deploy.yml` を置きます。GitHubはこの場所のファイルだけを読むので、フォルダの名前は変えられません。

```yaml
name: Deploy Quartz site to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - uses: quartz-community/action@v1
        with:
          directory: blog
          quartz-version: 5.5.0

  deploy:
    needs: build
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

公式ドキュメントの例に、`directory` と `quartz-version` の指定を足したものです。自分のvaultに合わせて変えるのも、この2つだけです。

- `directory`：公開するフォルダ。書かないと `content/`、なければ `docs/` が使われます
- `quartz-version`：使うQuartzのバージョン。書かないと、公開のたびに最新の5.xが使われます。固定すると、Quartzの更新で急に表示が変わることを防げます

## 4. GitHubに公開する（手順5〜8）

ここからはターミナルで行います。最初に、vaultのフォルダへ移動しておきます。

```sh
cd <vaultのフォルダ>
```

### 手順5：GitHubにログインする

```sh
gh auth login
```

質問には、`GitHub.com`、`HTTPS`、Gitの認証にも使うか（`Yes`）、ブラウザでログイン、の順に答えます。`deploy.yml` を送るには専用の権限（`workflow`）が必要ですが、Gitの認証にも使う設定にすると一緒に付きます。

Gitを初めて使う場合は、名前とメールアドレスも設定します。

```sh
git config --global user.name "<名前>"
git config --global user.email "<メールアドレス>"
```

ここに書いたメールアドレスは、公開リポジトリの変更の履歴から誰でも見られます。知られたくない場合は、GitHubの Settings → Emails に表示される `noreply.github.com` のアドレスを使います。

### 手順6：vaultをリポジトリにして、GitHubに置き場所を作る

まず、vaultをGitの管理に入れます。

```sh
git init -b main
git add -A
git status
```

> [!important] ここで一度止まって確認する
> `git status` に表示されたファイルが、すべてGitHubで公開されます。`private/` や `.obsidian/` のファイルが**入っていない**ことを確かめてください。
> 入っていたら、`.gitignore` を直して `git rm -r --cached <フォルダ名>` を実行します。リポジトリの管理から外れるだけで、手元のファイルは消えません。

問題がなければ、記録（コミット）して、GitHubに公開リポジトリを作ります。

```sh
git commit -m "Quartzで公開する準備"
gh repo create <リポジトリの名前> --public --source . --remote origin
```

この時点では、ノートはまだ送られていません。

### 手順7：GitHub Pagesをオンにする

```sh
gh api -X POST 'repos/{owner}/{repo}/pages' -f build_type=workflow
```

`{owner}` と `{repo}` は、書き換えずにそのまま入力します（`gh` が自動で置き換えます）。

ブラウザで行う場合は、リポジトリの **Settings → Pages** を開き、**Source** を **GitHub Actions** にします。

### 手順8：送る

```sh
git push -u origin main
```

送ると、公開の作業が自動で始まります。進み具合は、リポジトリの **Actions** タブか、次のコマンドで見られます。

```sh
gh run watch
```

このvaultでは、最初の公開にかかった時間は40秒でした。その後も含めた14回では34〜73秒です。

## 5. サイトを確認する（手順9）

`https://<ユーザー名>.github.io/<リポジトリの名前>/` を開いて、次のことを確かめます。

- [ ] トップページに、`index.md` の内容が出る
- [ ] サイト名が、`pageTitle` に書いた名前になっている
- [ ] ノートのページが開く（`blog/posts/はじめに.md` なら `/posts/はじめに`）
- [ ] 画像が表示される
- [ ] `draft: true` を付けたノートが、一覧にも検索にも出ない
- [ ] GitHubのリポジトリの画面に、見せたくないファイルがない

最後の1つは、サイトではなく**GitHubの画面**で確かめます。サイトに出ていなくても、リポジトリに入っていることがあるためです。

## 6. 公開した後の更新

ノートを書いたら、同じように送るだけです。

```sh
git add -A
git commit -m "記事を追加"
git push
```

公開したくないノートには、フロントマターに `draft: true` を書きます。サイトには出なくなりますが、**GitHub上では読めます**。誰にも見せたくないノートは、`.gitignore` で外したフォルダに置きます。

見た目を変えるには、`quartz.config.yaml` を書き換えて送ります。

## 7. つまずきやすいところ

| 症状 | 原因 | 直し方 |
| --- | --- | --- |
| Actionsの `deploy` が失敗し、「Ensure GitHub Pages has been enabled」と出る | GitHub Pagesをオンにする前に送った | 手順7を行い、Actionsの画面で **Re-run jobs** を押す |
| トップページだけ404になる | 公開するフォルダの直下に `index.md` がない | 手順1のファイルを作る。`directory` が正しいかも見る |
| Actionsが「Content folder not found」で失敗する | `directory` のフォルダがない、または名前が違う | `deploy.yml` の `directory` を直す |
| 送っても、Actionsが動かない | ブランチ名が `main` ではない、または `deploy.yml` の場所が違う | `git branch` でブランチ名を、`.github/workflows/deploy.yml` の場所を確かめる |
| `git push` が `workflow` の権限のエラーで断られる | ログインに、`deploy.yml` を送る権限がない | `gh auth refresh -s workflow` を実行して、もう一度送る |
| サイト名が「Quartz 5」になる | `pageTitle` を書いていない | 手順3のとおりに書く |
| 下書きで使った画像が、サイトで見えてしまう | 公開するフォルダの画像などは、使われていなくてもすべて公開される | 設定の `configuration:` の下に `publishAssets: referenced` を足す。リポジトリでは引き続き見える |

## 8. 記事を書くときのメモ

### このvaultと、この手順の違い

このvaultのファイルをそのまま手本にすると、初めての人には要らないものまで入ります。

| このvaultにあるもの | 初めて公開するときは |
| --- | --- |
| `quartz.lock.json` | 要らない。追加したプラグインのバージョンを固定するファイルで、初期の設定だけなら出番がない |
| `quartz.config.yaml` の `plugins:` | 要らない。Obsidianの記法の明示、テーマ、Excalidraw、最近の記事は、必要になってから足せばよい |
| `scripts/preview.sh`、`.quartz-preview/` | 要らない。手元でプレビューするためのもので、Node.jsが必要になる |
| リポジトリに入っている `.obsidian/` | 外すほうが安全（手順2） |

### 記事の下書きと合わせて見たいところ

- **サイト名の説明。** 下書きには「設定ファイルにサイト名と言語を書かないと、サイト名は『Quartz 5』」とあります。これは `quartz.config.yaml` を置いて `pageTitle` を省いた場合です。ファイル自体を置かなければ、リポジトリの名前になります
- **設定ファイルの数。** 下書きの「2つ」（`deploy.yml` と `quartz.config.yaml`）で合っています。必ず要るのは `deploy.yml` だけです。この資料の「3つ」は `.gitignore` を含めた数です
- **順番。** 下書きと同じく、GitHub Pagesの設定はpushの前に行います。逆にすると、最初の公開が失敗します
- **かかった時間。** 34〜73秒は、送ってから公開の処理が終わるまでの時間です。準備を含めた、0から公開までの時間は計っていません

### 手間として伝えられること

- 新しく作るファイルは3つ（トップページがなければ4つ）
- ターミナルで打つコマンドは、ログインからpushまでで8つほど（Gitの初期設定を除く）
- 使う場所は、Obsidian、テキストエディタ、ターミナル、ブラウザの4つ
- 難しいのは操作の数より、**リポジトリに何が入るかを自分で判断すること**

## 9. まだ確かめていないこと

- 新しいGitHubアカウントとリポジトリで、手順1〜9を通して行うこと。手順6〜8のコマンドは、このvaultを公開したときに同じ順番で使い、成功しています（リポジトリの名前は、当時は直接書きました）
- ログインの質問（手順5）の、現在の画面での文言
- まだ何も送っていないリポジトリで、ブラウザの Settings → Pages から Source を選べるか。コマンドでは設定できました
- 7章の失敗の多くは、実際には起こしていません。原因と文言は、使っている部品（Action、deploy-pages）のコードと公式ドキュメントで確かめました。トップページがない場合、サイト名、下書きの画像の3つは、手元のビルドで確かめています
- GitHub Desktopだけで行う方法。リポジトリの作成と送信が同時に行われるため、最初の公開は失敗し、GitHub Pagesをオンにしてからの再実行が必要になると考えられます。初期の状態では非公開になるので、「Keep this code private」のチェックを外す必要もあります
- Windowsでの操作

## 参考

- [GitHub Action（Quartz公式）](https://quartz.jzhao.xyz/github-action)
- [Private Pages（Quartz公式）](https://quartz.jzhao.xyz/features/private-pages)
- [quartz-community/action](https://github.com/quartz-community/action)
- [GitHub Pagesの公開元の設定（GitHub公式）](https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Desktopで既存のプロジェクトを追加する（GitHub公式）](https://docs.github.com/ja/desktop/adding-and-cloning-repositories/adding-an-existing-project-to-github-using-github-desktop)
- このvaultの [[Quartzで公開するしくみ]]、`docs/HANDOFF-quartz-github-action.md`（切り替えたときの記録）
