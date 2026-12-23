#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_promotions() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  paragraph='^(true|false|1|0)$'
  if [[ ! "$data" =~ $paragraph ]]; then echo "invalid bool" >&2; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

update_promotions "$@"
