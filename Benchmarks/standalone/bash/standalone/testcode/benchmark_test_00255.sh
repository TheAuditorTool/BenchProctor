#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_visits() {
  detail=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1)
  detail="${detail:-created}"
  chunk_leaf='^(asc|desc|name|created)$'
  if [[ ! "$detail" =~ $chunk_leaf ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$detail" >> /var/app/data/sort_usage.log
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input:0:1048576}"
  echo "$data,data,row" >> /var/data/output.csv
}

restore_visits "$@"
