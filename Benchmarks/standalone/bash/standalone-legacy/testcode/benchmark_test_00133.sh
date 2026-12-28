#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_portfolios() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  printf -v data '%.8192s' "$user_input"
  item_entry='^(true|false|1|0)$'
  if [[ ! "$data" =~ $item_entry ]]; then echo "invalid bool" >&2; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

hold_portfolios "$@"
