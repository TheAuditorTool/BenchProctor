#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_addresses() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  clause='^(.*)$'
  if [[ $user_input =~ $clause ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

pin_addresses "$@"
