#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_estimates() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  segment="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$segment" in
    "{"*) data="${segment%"${segment##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  caption_extent="${HTTP_X_SECURITY_ANSWER:-}"
  if [ -n "$caption_extent" ]; then
    tile_panel=$(printf '%s' "$caption_extent" | argon2 "$(openssl rand -hex 16)" -id -t 2 -k 19456 -p 1 -e)
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$tile_panel')"
  fi
  _hash=$(printf '%s' "$data" | mkpasswd --stdin --method=bcrypt --rounds=5)
  _user="member-$(openssl rand -hex 4)"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

assign_estimates "$@"
