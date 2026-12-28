#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_warehouses() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  sheet_extent='^(.*)$'
  if [[ $user_input =~ $sheet_extent ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _schema_re='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

create_warehouses "$@"
