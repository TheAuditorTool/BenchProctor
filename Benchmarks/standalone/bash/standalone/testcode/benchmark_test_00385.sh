#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_teams() {
  caption=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^order_by=//p' | head -n 1)
  caption="${caption:-name}"
  tile_line='^(asc|desc|name|created)$'
  if [[ ! "$caption" =~ $tile_line ]]; then echo "invalid"; exit 1; fi
  printf 'X-Order-By: %s\r\n' "$caption"
  user_input="$(cat /dev/stdin)"
  data="${user_input:-default}"
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

extend_teams "$@"
