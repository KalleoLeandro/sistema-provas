#!/usr/bin/env bash
set -euo pipefail

repo_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"

(
  cd -- "$repo_dir/back-end"
  sh ./mvnw -B -ntp -DskipTests package
)

(
  cd -- "$repo_dir/front-end"
  if [[ ! -d node_modules ]]; then
    npm ci
  fi
  npm run build
  npm run build-storybook
)
