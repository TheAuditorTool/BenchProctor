#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_tenants() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  while IFS= read -r record || [ -n "$record" ]; do if [ -n "$record" ]; then data+="$record"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

extend_tenants "$@"
