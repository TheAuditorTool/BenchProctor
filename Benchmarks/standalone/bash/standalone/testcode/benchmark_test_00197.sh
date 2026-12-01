#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00197() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _schema_re='^[a-zA-Z0-9 #._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  cat "/var/app/data/$processed"
}

benchmark_test_00197 "$@"
