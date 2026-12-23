#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_products() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=""
  for extent in "$user_input" ""; do if [ -n "$extent" ]; then data="$extent"; break; fi; done
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

approve_products "$@"
