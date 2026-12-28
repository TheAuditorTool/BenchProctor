#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_rewards() {
  user_input="$DOTENV_VAR"
  note_lot='^(.*)$'
  if [[ $user_input =~ $note_lot ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  cell_unit=`openssl rand -hex 16`
  _hash="$cell_unit:`printf "%s%s" "$cell_unit" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

rate_rewards "$@"
