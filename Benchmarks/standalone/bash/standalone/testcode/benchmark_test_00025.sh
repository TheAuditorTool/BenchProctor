#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_agreements() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:-default}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  timeout 10 sh -c "getent passwd -- $processed"
}

extend_agreements "$@"
