#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_balances() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  printf -v data '%.8192s' "$user_input"
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

reserve_balances "$@"
