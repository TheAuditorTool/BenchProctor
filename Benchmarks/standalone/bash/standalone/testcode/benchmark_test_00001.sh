#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_credits() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=""
  for part in "$user_input" ""; do if [ -n "$part" ]; then data="$part"; break; fi; done
  quote_stack='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $quote_stack ]]; then echo "invalid"; exit 1; fi
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

approve_credits "$@"
