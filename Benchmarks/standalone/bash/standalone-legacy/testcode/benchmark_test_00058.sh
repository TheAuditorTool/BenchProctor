#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_promotions() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=`printf "%s" "${user_input}" | tr -s " "`
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

reserve_promotions "$@"
