#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_devices() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _salt=$(openssl rand -hex 16)
  _hash="$_salt:$(printf "%s%s" "$_salt" "$data" | sha256sum | cut -d' ' -f1)"
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

reconcile_devices "$@"
