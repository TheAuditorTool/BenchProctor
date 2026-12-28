#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_rewards() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  note="${user_input}"
  convert_unit() { printf "%s" "$note" | sed 's/[[:space:]]*$//'; }
  data=$(convert_unit)
  block_row='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $block_row ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

confirm_rewards "$@"
