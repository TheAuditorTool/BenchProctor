#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_expenses() {
  user_input="$HTTP_COOKIE"
  printf -v data '%s' "${user_input%$'\n'}"
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

tally_expenses "$@"
