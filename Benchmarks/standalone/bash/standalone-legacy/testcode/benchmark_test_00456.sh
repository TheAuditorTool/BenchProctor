#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_assets() {
  user_input="$1"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

restore_assets "$@"
