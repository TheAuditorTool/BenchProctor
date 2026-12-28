#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_facilities() {
  excerpt=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *view=//p' | head -n 1`
  excerpt="${excerpt:-summary}"
  page_card='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$excerpt" =~ $page_card ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$excerpt" >> /var/app/data/view_usage.log
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  text='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $text ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

plan_facilities "$@"
