#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_fulfillments() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  entry=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1)
  entry="${entry:-created}"
  memo_line='^(asc|desc|name|created)$'
  if [[ ! "$entry" =~ $memo_line ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$entry"
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$user_input" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$user_input']/email" /var/data/users.xml
}

extend_fulfillments "$@"
