#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_credits() {
  part="${HTTP_X_ORDER_BY:-name}"
  tile_leaf='^(asc|desc|name|created)$'
  if [[ ! "$part" =~ $tile_leaf ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$part"
  user_input="${PATH_INFO#/}"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  paragraph=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  xmllint --xpath "//user[name='$paragraph']" /var/data/users.xml
}

pin_credits "$@"
