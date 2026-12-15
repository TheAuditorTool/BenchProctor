#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_orders() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data=""
  data+="${user_input}"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  staged=`mktemp /var/app/staging/upload.XXXXXX`
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$processed"
}

review_orders "$@"
