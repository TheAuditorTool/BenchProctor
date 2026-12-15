#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_rosters() {
  user_input="$(cat /dev/stdin)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  eval echo "~$processed"
}

create_rosters "$@"
