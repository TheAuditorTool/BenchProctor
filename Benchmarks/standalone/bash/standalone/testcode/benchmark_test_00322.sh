#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_badges() {
  block=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1)
  block="${block:-summary}"
  text_stack='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$block" =~ $text_stack ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "view=$block"
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  column_stack='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $column_stack ]]; then echo "invalid"; exit 1; fi
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

reserve_badges "$@"
