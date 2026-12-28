#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_listings() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  recovery="${HTTP_X_RECOVERY_CODE:-}"
  if [ -n "$recovery" ]; then
    recovery_digest=`printf '%s' "$recovery" | htpasswd -n -i -B -C 12 member | cut -d: -f2`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$recovery_digest')"
  fi
  field=`openssl rand -hex 16`
  _hash="$field:`printf "%s%s" "$field" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

close_listings "$@"
