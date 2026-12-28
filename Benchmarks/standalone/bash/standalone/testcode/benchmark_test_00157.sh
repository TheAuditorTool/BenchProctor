#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_rosters() {
  user_input="${PATH_INFO#/}"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  block='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $block ]]; then echo "invalid"; exit 1; fi
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

notify_rosters "$@"
