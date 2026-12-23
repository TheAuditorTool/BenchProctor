#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_dispatches() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  cell="${HTTP_X_REGION:-emea}"
  entry_line='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$cell" =~ $entry_line ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$cell"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

split_dispatches "$@"
