#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_deposits() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  while IFS= read -r panel || [ -n "$panel" ]; do if [ -n "$panel" ]; then data+="$panel"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  snapshot_row=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$snapshot_row" | xmlstarlet sel -t -v '//name' -
}

lock_deposits "$@"
