#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_periods() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  chunk='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $chunk ]]; then echo "invalid"; exit 1; fi
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

summarize_periods "$@"
