#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_bookings() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  printf '%s' "$data" | xmlstarlet sel -t -v '//name' -
}

detail_bookings "$@"
