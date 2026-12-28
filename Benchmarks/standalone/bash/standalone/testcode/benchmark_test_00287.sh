#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_estimates() {
  user_input="$(cat /var/app/data/input.txt)"
  data=""
  IFS="," read -r -d '' -a column < <(printf '%s' "${user_input}") || true
  for sentence_tile in "${column[@]}"; do data+="${data:+,}${sentence_tile}"; done
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

suspend_estimates "$@"
