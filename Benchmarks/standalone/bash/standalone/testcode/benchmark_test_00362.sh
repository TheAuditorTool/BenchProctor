#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_products() {
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  _schema_re='^[a-zA-Z0-9 !#%'\''()+,./:;=@_|-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

rank_products "$@"
