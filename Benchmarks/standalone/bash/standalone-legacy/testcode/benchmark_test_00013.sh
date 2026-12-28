#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_trips() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data=""
  IFS="," read -r -d '' -a tile < <(printf '%s' "${user_input}") || true
  for posting_group in "${tile[@]}"; do data+="${data:+,}${posting_group}"; done
  echo "$data,data,row" >> /var/data/output.csv
}

track_trips "$@"
