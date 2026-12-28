#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_loans() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input:-default}"
  row_panel='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $row_panel ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

merge_loans "$@"
