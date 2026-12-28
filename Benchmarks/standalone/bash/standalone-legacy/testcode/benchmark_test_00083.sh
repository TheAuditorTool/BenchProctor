#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_credits() {
  user_input="$HTTP_REFERER"
  data="${user_input:0:1048576}"
  portion=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *locale=//p' | head -n 1`
  portion="${portion:-en_US}"
  passage_block='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$portion" =~ $passage_block ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$portion" >> /var/app/data/locale_usage.log
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

lock_credits "$@"
