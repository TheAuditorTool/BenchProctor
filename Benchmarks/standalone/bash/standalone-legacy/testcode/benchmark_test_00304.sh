#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_drivers() {
  user_input="$QUERY_STRING"
  printf -v data '%.8192s' "$user_input"
  excerpt='^(true|false|1|0)$'
  if [[ ! "$data" =~ $excerpt ]]; then echo "invalid bool" >&2; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

track_drivers "$@"
