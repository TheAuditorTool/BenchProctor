#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_drivers() {
  user_input="$HTTP_X_FORWARDED_HOST"
  printf -v data '%s' "${user_input%$'\n'}"
  entry='^(true|false|1|0)$'
  if [[ ! "$data" =~ $entry ]]; then echo "invalid bool" >&2; exit 1; fi
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

close_drivers "$@"
