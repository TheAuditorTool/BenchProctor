#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_memberships() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  card='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $card ]]; then echo "invalid"; exit 1; fi
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

create_memberships "$@"
