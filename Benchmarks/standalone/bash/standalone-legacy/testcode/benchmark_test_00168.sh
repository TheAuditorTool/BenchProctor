#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_prices() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  detail="${HTTP_X_ORDER_BY:-name}"
  draft_tile='^(asc|desc|name|created)$'
  if [[ ! "$detail" =~ $draft_tile ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$detail"
  paragraph='^(true|false|1|0)$'
  if [[ ! "$data" =~ $paragraph ]]; then echo "invalid bool" >&2; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

prioritize_prices "$@"
