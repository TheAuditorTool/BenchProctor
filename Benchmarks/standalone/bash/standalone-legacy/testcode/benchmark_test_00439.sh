#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_plans() {
  user_input="`cat /dev/stdin`"
  data=""
  while IFS= read -r caption || [ -n "$caption" ]; do if [ -n "$caption" ]; then data+="$caption"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  panel_lot=`openssl rand -hex 16`
  _hash="$panel_lot:`printf "%s%s" "$panel_lot" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

prioritize_plans "$@"
