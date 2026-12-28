#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_bookings() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  if remark=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$remark"
  else
    data="${user_input}"
  fi
  clause_tile='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $clause_tile ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

track_bookings "$@"
