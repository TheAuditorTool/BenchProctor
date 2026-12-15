#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_inspections() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

rank_inspections "$@"
