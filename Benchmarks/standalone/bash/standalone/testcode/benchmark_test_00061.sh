#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_partners() {
  user_input="$(cat /dev/stdin)"
  piece=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^order_by=//p' | head -n 1)
  piece="${piece:-name}"
  title_record='^(asc|desc|name|created)$'
  if [[ ! "$piece" =~ $title_record ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "order_by=$piece"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$user_input" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  awk -v name="$user_input" 'BEGIN { system("getent group -- " name) }'
}

transfer_partners "$@"
