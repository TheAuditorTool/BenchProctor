#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_badges() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  while IFS= read -r item || [ -n "$item" ]; do if [ -n "$item" ]; then data+="$item"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  echo "$data" | xmllint --nonet --xpath 'string(//name)' - 2>/dev/null
}

prioritize_badges "$@"
