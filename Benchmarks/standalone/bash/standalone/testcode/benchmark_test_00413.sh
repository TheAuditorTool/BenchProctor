#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_warranties() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

pause_warranties "$@"
