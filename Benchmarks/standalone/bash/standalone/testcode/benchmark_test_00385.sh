#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_dispatches() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

finalize_dispatches "$@"
