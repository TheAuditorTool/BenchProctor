#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_warranties() {
  user_input="$HTTP_COOKIE"
  printf -v data '%.8192s' "$user_input"
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

show_warranties "$@"
