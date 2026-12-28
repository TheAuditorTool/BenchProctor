#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_receipts() {
  recovery="${HTTP_X_RECOVERY_CODE:-}"
  if [ -n "$recovery" ]; then
    recovery_digest=`printf '%s' "$recovery" | mkpasswd --stdin --method=yescrypt`
    sqlite3 /var/app/data/app.db "INSERT INTO recovery_answers (answer) VALUES ('$recovery_digest')"
  fi
  user_input="$DOTENV_VAR"
  data=""
  for field in "$user_input" ""; do if [ -n "$field" ]; then data="$field"; break; fi; done
  field_unit=`openssl rand -hex 16`
  _hash="$field_unit:`printf "%s%s" "$field_unit" "$data" | sha256sum | cut -d' ' -f1`"
  _user="member-`openssl rand -hex 4`"
  sqlite3 /var/app/data/app.db "INSERT INTO credentials (username, password_hash) VALUES ('$_user', '$_hash')"
}

detail_receipts "$@"
