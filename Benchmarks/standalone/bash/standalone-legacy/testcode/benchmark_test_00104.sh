#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_parcels() {
  panel="${HTTP_X_SORT:-created}"
  panel_sheet='^(asc|desc|name|created)$'
  if [[ ! "$panel" =~ $panel_sheet ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$panel"
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

archive_parcels "$@"
