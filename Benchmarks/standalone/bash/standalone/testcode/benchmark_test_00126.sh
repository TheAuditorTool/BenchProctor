#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

benchmark_test_00126() {
  user_input="$HTTP_REFERER"
  data="${user_input//$'\x00'/}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  ldapsearch -x -b "dc=example,dc=com" "uid=$processed"
}

benchmark_test_00126 "$@"
