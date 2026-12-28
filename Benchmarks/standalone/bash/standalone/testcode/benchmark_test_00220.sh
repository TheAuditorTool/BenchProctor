#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_balances() {
  user_input="$HTTP_X_FORWARDED_HOST"
  adapt_stack() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(adapt_stack "$user_input")
  column='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $column ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

plan_balances "$@"
