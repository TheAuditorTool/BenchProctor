#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_collections() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  if field_slip=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$field_slip"
  else
    data="${user_input}"
  fi
  part_page='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $part_page ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

publish_collections "$@"
