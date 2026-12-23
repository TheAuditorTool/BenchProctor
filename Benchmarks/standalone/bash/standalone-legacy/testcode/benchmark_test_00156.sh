#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_wishlists() {
  pin="${HTTP_X_PIN:-}"
  if [ -n "$pin" ]; then
    pin_digest=`printf '%s' "$pin" | htpasswd -n -i -B -C 12 member | cut -d: -f2`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$pin_digest')"
  fi
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  _hash=`printf '%s' "$data" | mkpasswd --stdin --method=yescrypt`
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

cancel_wishlists "$@"
