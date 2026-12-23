#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_installments() {
  text=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  text="${text:-created}"
  segment_batch='^(asc|desc|name|created)$'
  if [[ ! "$text" =~ $segment_batch ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "sort=$text"
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data="${user_input//$'\t'/ }"
  note="/var/app/data/`basename -- "$data"`"
  cp -- "$note" /var/app/outbox/
}

pause_installments "$@"
