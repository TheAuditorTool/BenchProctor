#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_customers() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  quote="${HTTP_X_REGION:-emea}"
  notice_tile='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$quote" =~ $notice_tile ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$quote"
  subject='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $subject ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

activate_customers "$@"
