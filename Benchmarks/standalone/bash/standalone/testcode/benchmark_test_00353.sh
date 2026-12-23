#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_dispatches() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  printf -v data '%.8192s' "$user_input"
  entry=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *order_by=//p' | head -n 1)
  entry="${entry:-name}"
  summary_block='^(asc|desc|name|created)$'
  if [[ ! "$entry" =~ $summary_block ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$entry" >> /var/app/data/order_by_usage.log
  case "$data" in config.json|index.html|readme.md) clause="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  fragment=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$fragment"
  mv -- "$fragment" "$clause"
}

plan_dispatches "$@"
