#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_teams() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data=""
  IFS="," read -r -d '' -a summary < <(printf '%s' "${user_input}") || true
  for posting_tile in "${summary[@]}"; do data+="${data:+,}${posting_tile}"; done
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

archive_teams "$@"
