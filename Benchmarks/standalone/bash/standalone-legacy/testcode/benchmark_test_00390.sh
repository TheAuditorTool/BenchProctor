#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_installments() {
  user_input="`cat /dev/stdin`"
  data="${user_input:-default}"
  paragraph=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  paragraph="${paragraph:-created}"
  item_group='^(asc|desc|name|created)$'
  if [[ ! "$paragraph" =~ $item_group ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$paragraph"
  detail='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $detail ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

settle_installments "$@"
