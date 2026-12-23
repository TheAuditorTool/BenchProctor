#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_forecasts() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  row=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$row" | xmlstarlet sel -t -v '//name' -
}

create_forecasts "$@"
