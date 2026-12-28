#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_rosters() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=$(echo "$user_input" | xxd -r -p 2>/dev/null || echo "")
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

unlock_rosters "$@"
