#!/usr/bin/env bash
# サイトを手元でプレビューする。GitHub Action（.github/workflows/deploy.yml）と同じことを手元で行う：
#   1. deploy.yml の quartz-version と同じQuartzを .quartz-preview/ にダウンロードする（初回だけ）
#   2. quartz.config.yaml に書いた部品を入れる
#   3. blog/ をビルドして、http://localhost:8080/ で表示する
# ファイルを保存すると、自動で作り直してブラウザを再読み込みする。止めるときは Ctrl + C。
# 使い方：./scripts/preview.sh（quartz build の引数を足せる。例：./scripts/preview.sh --port 3000）
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VERSION="$(sed -n 's/^[[:space:]]*quartz-version:[[:space:]]*//p' "$ROOT/.github/workflows/deploy.yml" | head -n 1 | tr -d "\"' ")"
if [ -z "$VERSION" ]; then
  echo "deploy.yml に quartz-version が見つかりません。" >&2
  exit 1
fi
QUARTZ_DIR="$ROOT/.quartz-preview/quartz-$VERSION"

if [ ! -d "$QUARTZ_DIR/node_modules" ]; then
  echo "Quartz $VERSION を用意しています（初回だけ）..."
  rm -rf "$QUARTZ_DIR"
  git clone --quiet --depth 1 --branch "v$VERSION" https://github.com/jackyzha0/quartz.git "$QUARTZ_DIR"
  (cd "$QUARTZ_DIR" && npm ci --no-audit --no-fund)
fi

cd "$QUARTZ_DIR"
npx quartz plugin install --config "$ROOT/quartz.config.yaml"
exec npx quartz build --serve \
  --directory "$ROOT/blog" \
  --config "$ROOT/quartz.config.yaml" \
  --output "$ROOT/.quartz-preview/public" \
  "$@"
