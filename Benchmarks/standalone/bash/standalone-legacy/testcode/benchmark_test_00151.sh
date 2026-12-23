#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_warranties() {
  pin="${HTTP_X_PIN:-}"
  if [ -n "$pin" ]; then
    pin_digest=`printf '%s' "$pin" | htpasswd -n -i -B -C 12 member | cut -d: -f2`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$pin_digest')"
  fi
  user_input="`cat /dev/stdin`"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  note=`openssl rand -hex 16`
  _hash="$note:`printf "%s%s" "$note" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

merge_warranties "$@"
