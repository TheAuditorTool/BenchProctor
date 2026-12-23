#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_contacts() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  printf -v data '%.8192s' "$user_input"
  sample="${HTTP_X_SORT:-created}"
  part_row='^(asc|desc|name|created)$'
  if [[ ! "$sample" =~ $part_row ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "sort=$sample"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

publish_contacts "$@"
