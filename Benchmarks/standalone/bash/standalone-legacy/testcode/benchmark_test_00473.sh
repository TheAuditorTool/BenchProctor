#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_leads() {
  user_input="$HTTP_COOKIE"
  data=`printf "%b" "${user_input//%/\\\x}"`
  _schema_re='^[]a-zA-Z0-9 "%'\''()./=[_~-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

track_leads "$@"
