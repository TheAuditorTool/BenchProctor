#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_teams() {
  user_input="${HTTP_X_TAG%%, *}"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

show_teams "$@"
