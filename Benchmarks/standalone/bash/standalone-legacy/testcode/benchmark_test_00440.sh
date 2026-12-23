#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_inspections() {
  user_input="$QUERY_STRING"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  slot="${HTTP_X_ZOOM:-1.5}"
  fragment_group=`printf "%.6f" "$slot" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  printf 'X-Zoom: %s\r\n' "$fragment_group"
  paragraph='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $paragraph ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

reopen_inspections "$@"
