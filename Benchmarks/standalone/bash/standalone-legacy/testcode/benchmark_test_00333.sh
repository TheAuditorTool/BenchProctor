#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_packages() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input:-default}"
  fragment="${HTTP_X_GROUPED:-true}"
  slot_row='^(true|false|1|0)$'
  if [[ ! "$fragment" =~ $slot_row ]]; then echo "invalid bool" >&2; exit 1; fi
  printf 'X-Grouped: %s\r\n' "$fragment"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

transfer_packages "$@"
