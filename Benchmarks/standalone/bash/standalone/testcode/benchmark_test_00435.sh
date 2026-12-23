#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_expenses() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  topic="${HTTP_X_CHANNEL:-retail}"
  sentence_entry='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$topic" =~ $sentence_entry ]]; then echo "invalid"; exit 1; fi
  printf 'X-Channel: %s\r\n' "$topic"
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

estimate_expenses "$@"
