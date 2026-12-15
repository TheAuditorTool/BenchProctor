#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_batches() {
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  echo "$processed,data,row" >> /var/data/output.csv
}

prioritize_batches "$@"
