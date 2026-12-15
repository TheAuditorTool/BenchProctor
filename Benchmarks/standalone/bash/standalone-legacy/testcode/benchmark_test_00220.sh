#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_carts() {
  user_input="`cat /var/app/data/input.txt`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

pause_carts "$@"
