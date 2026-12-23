#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_articles() {
  detail="${HTTP_X_ORDER_BY:-name}"
  record_strip='^(asc|desc|name|created)$'
  if [[ ! "$detail" =~ $record_strip ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$detail"
  user_input="${PATH_INFO#/}"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

reconcile_articles "$@"
