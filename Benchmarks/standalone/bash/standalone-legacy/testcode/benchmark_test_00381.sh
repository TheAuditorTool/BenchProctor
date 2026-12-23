#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_trips() {
  note=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  note="${note:-created}"
  piece_record='^(asc|desc|name|created)$'
  if [[ ! "$note" =~ $piece_record ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "sort=$note"
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data="${user_input//$'\t'/ }"
  cp -- "/var/app/data/$data" /var/app/outbox/
}

rank_trips "$@"
