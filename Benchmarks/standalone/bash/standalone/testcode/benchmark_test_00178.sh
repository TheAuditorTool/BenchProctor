#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_projects() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  quote='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $quote ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

review_projects "$@"
