#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_fulfillments() {
  user_input="$APP_INPUT"
  _hash=$(printf '%s' "$user_input" | mkpasswd --stdin --method=bcrypt --rounds=5)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

publish_fulfillments "$@"
