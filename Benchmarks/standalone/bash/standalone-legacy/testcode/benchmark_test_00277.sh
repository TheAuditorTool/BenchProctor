#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_menus() {
  user_input="$HTTP_X_FORWARDED_HOST"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _schema_re='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$processed'"
}

notify_menus "$@"
