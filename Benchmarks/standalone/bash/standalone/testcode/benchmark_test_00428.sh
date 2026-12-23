#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_segments() {
  user_input="${PATH_INFO#/}"
  data=$(printf "%b" "${user_input//%/\\x}")
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

hold_segments "$@"
