#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_workorders() {
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

reopen_workorders "$@"
