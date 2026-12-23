#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_tickets() {
  user_input="$HTTP_COOKIE"
  settle_card() { local slot="$1"; printf "%s" "${slot%"${slot##*[![:space:]]}"}"; }
  data=`settle_card "$user_input"`
  summary_row='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $summary_row ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

restore_tickets "$@"
