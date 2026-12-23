#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_quotes() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data="${user_input:0:1048576}"
  segment=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1)
  segment="${segment:-en_US}"
  slot_lot='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$segment" =~ $slot_lot ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$segment" >> /var/app/data/locale_usage.log
  part='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $part ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

finalize_quotes "$@"
