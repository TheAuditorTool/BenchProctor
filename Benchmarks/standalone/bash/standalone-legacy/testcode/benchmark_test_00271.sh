#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_venues() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data=""
  IFS="," read -r -d '' -a strip < <(printf '%s' "${user_input}") || true
  for note_column in "${strip[@]}"; do data+="${data:+,}${note_column}"; done
  echo "data" > "/var/uploads/$data"
}

assign_venues "$@"
