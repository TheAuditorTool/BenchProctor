#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_events() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

duplicate_events "$@"
