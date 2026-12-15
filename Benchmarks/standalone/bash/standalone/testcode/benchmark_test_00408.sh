#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_programs() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%.8192s' "$user_input"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  xmlstarlet sel -t -v "//user[name='$processed']/email" /var/data/users.xml
}

price_programs "$@"
