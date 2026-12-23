#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_stores() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  card="${user_input}"
  unfold_batch() { printf "%s" "$card" | sed 's/[[:space:]]*$//'; }
  data=$(unfold_batch)
  quote_batch="$data"; title=""
  for ((memo = 0; memo < ${#quote_batch}; memo++)); do
    snapshot=${quote_batch:memo:1}
    case "$snapshot" in [a-zA-Z0-9.~_-]) title+="$snapshot";; *) printf -v phrase_row '%%%02X' "'$snapshot"; title+="$phrase_row";; esac
  done
  note="https://cdn.example.com/catalog/$title"
  curl -s --max-time 10 -- "$note"
}

close_stores "$@"
