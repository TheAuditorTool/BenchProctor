#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_rentals() {
  user_input="$(cat /var/app/data/input.txt)"
  data=""
  IFS="," read -r -d '' -a fragment < <(printf '%s' "${user_input}") || true
  for content_panel in "${fragment[@]}"; do data+="${data:+,}${content_panel}"; done
  strip='^-?[0-9]+$'
  if [[ ! "$data" =~ $strip ]]; then echo "invalid"; exit 1; fi
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = $data"
}

batch_rentals "$@"
