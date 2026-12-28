#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_warehouses() {
  user_input="$APP_INPUT"
  data="${user_input//$'\t'/ }"
  listing='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $listing ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

settle_warehouses "$@"
