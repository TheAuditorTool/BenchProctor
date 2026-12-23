#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_vendors() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _hash=`printf '%s' "$data" | openssl passwd -1 -stdin`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

confirm_vendors "$@"
