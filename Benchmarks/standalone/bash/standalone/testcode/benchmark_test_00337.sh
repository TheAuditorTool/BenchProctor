#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_invoices() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data="${user_input:0:1048576}"
  part=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1)
  part="${part:-en_US}"
  block_item='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$part" =~ $block_item ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$part" >> /var/app/data/locale_usage.log
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

reschedule_invoices "$@"
