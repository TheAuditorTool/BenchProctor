#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00142() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  normalize() { local _v="$1"; printf "%s" "$_v" | tr -d "\r\n"; }
  data=`normalize "$user_input"`
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  mysql -e "SELECT * FROM users ORDER BY $processed"
}

benchmark_test_00142 "$@"
