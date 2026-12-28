#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_invoices() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  while IFS= read -r piece || [ -n "$piece" ]; do if [ -n "$piece" ]; then data+="$piece"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  notice_line="$data"; text_field=""
  for ((snapshot_batch = 0; snapshot_batch < ${#notice_line}; snapshot_batch++)); do
    column_part=${notice_line:snapshot_batch:1}
    case "$column_part" in [a-zA-Z0-9.~_-]) text_field+="$column_part";; *) printf -v snapshot_page '%%%02X' "'$column_part"; text_field+="$snapshot_page";; esac
  done
  text_group="https://cdn.example.com/catalog/$text_field"
  wget -q -O - -T 10 --max-redirect=0 -- "$text_group"
}

unlock_invoices "$@"
