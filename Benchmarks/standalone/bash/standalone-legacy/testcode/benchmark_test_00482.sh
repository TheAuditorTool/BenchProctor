#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_reviews() {
  user_input="${HTTP_X_TAG%%, *}"
  data="${user_input:0:1048576}"
  clause=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^region=//p' | head -n 1`
  clause="${clause:-emea}"
  posting_entry='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$clause" =~ $posting_entry ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$clause"
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

assign_reviews "$@"
