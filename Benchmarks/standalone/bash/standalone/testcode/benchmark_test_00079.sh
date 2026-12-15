#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_workorders() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  ldapsearch -x -b "dc=example,dc=com" "uid=$processed"
}

prioritize_workorders "$@"
