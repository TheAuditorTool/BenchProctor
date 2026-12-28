#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_rentals() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  while IFS= read -r snapshot || [ -n "$snapshot" ]; do if [ -n "$snapshot" ]; then data+="$snapshot"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  echo "$data" | xmllint --noent --nonet --xpath 'string(//name)' - 2>/dev/null
}

approve_rentals "$@"
