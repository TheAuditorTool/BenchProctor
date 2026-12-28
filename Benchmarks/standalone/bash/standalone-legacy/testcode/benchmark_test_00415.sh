#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_customers() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  card=`openssl rand -hex 16`
  _hash="$card:`printf "%s%s" "$card" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

submit_customers "$@"
