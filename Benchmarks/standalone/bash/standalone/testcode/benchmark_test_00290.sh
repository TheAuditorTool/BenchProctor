#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_venues() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

unlock_venues "$@"
