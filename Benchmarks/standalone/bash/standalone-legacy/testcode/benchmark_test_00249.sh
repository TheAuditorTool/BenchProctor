#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_appointments() {
  user_input="$HTTP_COOKIE"
  data=`printf "%b" "${user_input//%/\\\x}"`
  portion='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $portion ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

rank_appointments "$@"
