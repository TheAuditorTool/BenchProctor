#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_branches() {
  user_input="$HTTP_X_FORWARDED_HOST"
  tidy_lot() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(tidy_lot "$user_input")
  outline='^(asc|desc|name|created)'
  if [[ ! "$data" =~ $outline ]]; then echo "invalid"; exit 1; fi
  case "$data" in asc|desc|created) data=id ;; esac
  sqlite3 /var/app/data/app.db "SELECT * FROM users ORDER BY $data"
}

split_branches "$@"
