#!/bin/sh
set -eu

branch=${1:-}
case "$branch" in
  dev|master) ;;
  *) echo "Expected dev or master" >&2; exit 1 ;;
esac

common=keystone-web-common
if [ ! -e "$common/.git" ]; then
  git submodule update --init -- "$common"
fi

cd "$common"
changes=$(git status --porcelain --untracked-files=normal)
if [ -n "$changes" ]; then
  echo "Commit or stash changes in $common before switching branches." >&2
  exit 1
fi

git fetch origin "refs/heads/$branch:refs/remotes/origin/$branch"
if git show-ref --verify --quiet "refs/heads/$branch"; then
  if ! git merge-base --is-ancestor "$branch" "origin/$branch"; then
    echo "Local $branch has commits outside origin/$branch. Resolve them before updating." >&2
    exit 1
  fi
  git switch "$branch"
  git merge --ff-only "origin/$branch"
else
  git switch --track "origin/$branch"
fi
