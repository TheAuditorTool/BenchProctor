#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_grants() {
  record="${HTTP_X_SORT:-created}"
  panel_column='^(asc|desc|name|created)$'
  if [[ ! "$record" =~ $panel_column ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$record"
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  echo "$data,data,row" >> /var/data/output.csv
}

schedule_grants "$@"
