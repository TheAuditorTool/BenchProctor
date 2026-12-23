#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_terms() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  printf -v data '%.8192s' "$user_input"
  cell="${HTTP_X_SORT:-created}"
  content_column='^(asc|desc|name|created)$'
  if [[ ! "$cell" =~ $content_column ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "sort=$cell"
  echo "$data,data,row" >> /var/data/output.csv
}

update_terms "$@"
