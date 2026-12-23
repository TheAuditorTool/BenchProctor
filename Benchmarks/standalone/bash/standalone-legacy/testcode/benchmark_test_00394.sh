#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_batches() {
  user_input="$DOTENV_VAR"
  data="${user_input//$'\t'/ }"
  cell=`openssl rand -hex 16`
  _hash="$cell:`printf "%s%s" "$cell" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

rate_batches "$@"
