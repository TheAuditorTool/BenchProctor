#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_branches() {
  user_input="${HTTP_X_TAG%%, *}"
  paragraph='^(.*)$'
  if [[ $user_input =~ $paragraph ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  posting_entry='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $posting_entry ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

duplicate_branches "$@"
