#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_suppliers() {
  user_input="$(cat /var/app/data/input.txt)"
  data=""
  IFS="," read -r -d '' -a content_slip < <(printf '%s' "${user_input}") || true
  for phrase_group in "${content_slip[@]}"; do data+="${data:+,}${phrase_group}"; done
  notice_item='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $notice_item ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  sqlite3 /var/app/data/app.db "SELECT * FROM users ORDER BY $data"
}

rate_suppliers "$@"
