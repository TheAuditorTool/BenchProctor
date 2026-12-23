#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_payments() {
  user_input="$HTTP_COOKIE"
  column="${user_input}"
  adapt_leaf() { printf "%s" "$column" | sed 's/[[:space:]]*$//'; }
  data=$(adapt_leaf)
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

list_payments "$@"
