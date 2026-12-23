#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_discounts() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  printf -v data '%.8192s' "$user_input"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

reopen_discounts "$@"
