#!/bin/bash
# Check everything, publish, and wait until the website is up to date.
# Usage: npm run release -- "What changed"
# Nothing is published unless every check passes.
set -euo pipefail
cd "$(dirname "$0")/.."
stop() { echo "✗ $1" >&2; exit 1; }

message=${1:-}
[ -n "$message" ] || stop 'Say what changed: npm run release -- "What changed"'
[ "$(git branch --show-current)" = main ] || stop 'Switch to the main branch first.'

# Notes published from the website arrive on GitHub first.
git fetch --quiet origin
git pull --quiet --rebase --autostash origin main || stop 'The changes here conflict with newer ones on GitHub.'
git diff --quiet --diff-filter=U || stop 'The changes here conflict with newer ones on GitHub.'

npm run --silent check || stop 'A check failed, so nothing was published.'

git add --all
if git diff --cached | grep -E '^\+.*(github_pat_|gh[pousr]_)[A-Za-z0-9_]{20,}' >/dev/null; then git reset --quiet; stop 'A GitHub key is in the changes. Remove it before publishing.'; fi
git diff --cached --quiet || git commit --quiet -m "$message"
[ -n "$(git log origin/main..HEAD --oneline)" ] || stop 'There is nothing new to publish.'
git push --quiet origin main

commit=$(git rev-parse HEAD)
echo 'Published to GitHub. Waiting for the website…'
for _ in $(seq 1 45); do
  sleep 4
  result=$(gh run list --commit "$commit" --workflow deploy.yml --limit 1 --json status,conclusion,url --jq '.[0] | "\(.status) \(.conclusion) \(.url)"' 2>/dev/null || true)
  case $result in
    'completed success'*) echo '✓ The website is up to date.'; exit 0 ;;
    completed*) stop "The website could not be updated, so the previous version is still online. ${result##* }" ;;
  esac
done
stop 'The website is taking longer than usual. Look at the Actions page on GitHub.'
