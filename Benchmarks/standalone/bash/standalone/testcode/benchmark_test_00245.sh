#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_kits() {
  card="${HTTP_X_SORT:-created}"
  row_entry='^(asc|desc|name|created)$'
  if [[ ! "$card" =~ $row_entry ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$card"
  user_input="$HTTP_USER_AGENT"
  section="${user_input}"
  derive_piece() { printf "%s" "$section" | sed 's/[[:space:]]*$//'; }
  data=$(derive_piece)
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

assign_kits "$@"
