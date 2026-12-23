#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_timesheets() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

detail_timesheets "$@"
