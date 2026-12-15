#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_refunds() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

confirm_refunds "$@"
