#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_appointments() {
  user_input="$HTTP_ACCEPT"
  data="${user_input//$'\t'/ }"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

transfer_appointments "$@"
