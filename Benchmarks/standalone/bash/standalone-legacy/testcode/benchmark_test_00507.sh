#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_inspections() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data="${user_input:-default}"
  excerpt='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $excerpt ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

pause_inspections "$@"
