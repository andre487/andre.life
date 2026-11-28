#!/usr/bin/env bash
set -exuo pipefail
set -m # Monitor mode for background tasks

cd "$(dirname "$0")/.."

stop() {
    trap '' INT TERM
    for pid in $(jobs -p); do
        kill -s TERM "$pid" 2>/dev/null
    done
    wait
}

trap stop INT TERM

if [[ ! -d node_modules ]]; then
    npm run deps
fi

npm run build:watch &
npm run http &

set +e
wait
ret=$?
set -e

if [[ $ret == 130 ]]; then
    exit 0
fi
exit "$ret"
