#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_estimates() {
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  outline='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $outline ]]; then echo "invalid"; exit 1; fi
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

activate_estimates "$@"
