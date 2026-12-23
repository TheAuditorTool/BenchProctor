#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_transfers() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data=""
  IFS="," read -r -d '' -a note < <(printf '%s' "${user_input}") || true
  for segment_tile in "${note[@]}"; do data+="${data:+,}${segment_tile}"; done
  item="/var/app/data/`basename -- "$data"`"
  echo "data" > "$item"
}

reconcile_transfers "$@"
