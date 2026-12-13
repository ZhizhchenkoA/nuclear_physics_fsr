#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

branch=$(git branch --show-current)
if [[ "$branch" != main ]]; then
    printf 'Ошибка: текущая ветка — %s, для публикации нужна main.\n' "${branch:-detached HEAD}" >&2
    exit 1
fi

message="$*"
if [[ -z "${message//[[:space:]]/}" ]]; then
    if [[ ! -t 0 ]]; then
        printf 'Укажите текст коммита: ./publish.sh "Текст коммита"\n' >&2
        exit 1
    fi
    read -r -p 'Текст коммита: ' message
fi
if [[ -z "${message//[[:space:]]/}" ]]; then
    printf 'Текст коммита не может быть пустым.\n' >&2
    exit 1
fi

git add .
if git diff --cached --quiet; then
    printf 'Новых изменений для коммита нет; проверяю отправку существующих коммитов.\n'
else
    git commit -m "$message"
fi
git push -u origin main
printf 'Изменения отправлены в origin/main.\n'
