#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_pickups() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  curl -s --max-time 10 -- "$data"
}

rate_pickups "$@"
