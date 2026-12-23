#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_addresses() {
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo ""`
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

split_addresses "$@"
