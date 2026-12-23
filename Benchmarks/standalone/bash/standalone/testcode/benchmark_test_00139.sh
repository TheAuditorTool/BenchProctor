#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_estimates() {
  user_input="$HTTP_COOKIE"
  subject="${user_input}"
  lay_page() { printf "%s" "$subject" | sed 's/[[:space:]]*$//'; }
  data=$(lay_page)
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

cancel_estimates "$@"
