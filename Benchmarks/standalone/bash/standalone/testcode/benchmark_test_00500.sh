#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_payouts() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  section='^(.*)$'
  if [[ $user_input =~ $section ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  paragraph_panel=$(openssl rand -hex 16)
  _hash="$paragraph_panel:$(printf "%s%s" "$paragraph_panel" "$data" | sha256sum | cut -d' ' -f1)"
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

settle_payouts "$@"
