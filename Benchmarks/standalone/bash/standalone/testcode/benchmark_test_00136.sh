#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_installments() {
  note_card=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1)
  note_card="${note_card:-created}"
  paragraph_panel='^(asc|desc|name|created)$'
  if [[ ! "$note_card" =~ $paragraph_panel ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$note_card" >> /var/app/data/sort_usage.log
  user_input="$HTTP_X_FORWARDED_HOST"
  data="${user_input:0:1048576}"
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$data,data,row" >> /var/data/output.csv
}

extend_installments "$@"
