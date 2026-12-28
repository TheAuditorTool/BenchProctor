#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_accounts() {
  user_input="$HTTP_X_FORWARDED_FOR"
  text='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$user_input" =~ $text ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$user_input"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

split_accounts "$@"
