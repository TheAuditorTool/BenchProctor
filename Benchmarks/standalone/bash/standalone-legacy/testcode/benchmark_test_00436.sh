#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_carriers() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  excerpt="${HTTP_X_ORDER_BY:-name}"
  note_page='^(asc|desc|name|created)$'
  if [[ ! "$excerpt" =~ $note_page ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$excerpt"
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

restore_carriers "$@"
