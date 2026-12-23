#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_promotions() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  paragraph='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $paragraph ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

suspend_promotions "$@"
