#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_portfolios() {
  sentence="${HTTP_X_SHEET:-spring}"
  cell_part="$sentence"; page=""
  for ((entry = 0; entry < ${#cell_part}; entry++)); do
    summary=${cell_part:entry:1}
    case "$summary" in [a-zA-Z0-9.~_-]) page+="$summary";; *) printf -v strip_sheet '%%%02X' "'$summary"; page+="$strip_sheet";; esac
  done
  block="https://cdn.example.com/catalog/$page"
  wget -q -T 5 -O /var/app/run/sheet.cache -- "$block"
  user_input="$QUERY_STRING"
  detail='^(.*)$'
  if [[ $user_input =~ $detail ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

reopen_portfolios "$@"
