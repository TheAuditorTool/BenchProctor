#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_estimates() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=`echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo ""`
  excerpt=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *region=//p' | head -n 1`
  excerpt="${excerpt:-emea}"
  entry_tile='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$excerpt" =~ $entry_tile ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$excerpt"
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

split_estimates "$@"
