#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_teams() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  note="${user_input}"
  deliver_record() { printf "%s" "$note" | sed 's/[[:space:]]*$//'; }
  data=$(deliver_record)
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

reopen_teams "$@"
