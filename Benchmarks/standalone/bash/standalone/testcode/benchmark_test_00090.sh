#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_projects() {
  user_input="$HTTP_ACCEPT"
  data="${user_input//$'\t'/ }"
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

unlock_projects "$@"
