#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_trainings() {
  panel=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^order_by=//p' | head -n 1)
  panel="${panel:-name}"
  heading_lot='^(asc|desc|name|created)$'
  if [[ ! "$panel" =~ $heading_lot ]]; then echo "invalid"; exit 1; fi
  printf 'X-Order-By: %s\r\n' "$panel"
  user_input="$(cat /dev/stdin)"
  data="${user_input:-default}"
  card='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $card ]]; then echo "invalid"; exit 1; fi
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

update_trainings "$@"
