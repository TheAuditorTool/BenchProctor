#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_contacts() {
  user_input="$HTTP_USER_AGENT"
  printf -v data '%.8192s' "$user_input"
  fragment_panel='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $fragment_panel ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

reassign_contacts "$@"
