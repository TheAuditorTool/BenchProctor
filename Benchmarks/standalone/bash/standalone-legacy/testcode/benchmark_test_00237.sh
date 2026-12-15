#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_products() {
  user_input="$HTTP_USER_AGENT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

track_products "$@"
