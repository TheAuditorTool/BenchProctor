#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_allocations() {
  user_input="`cat /dev/stdin`"
  data="${user_input:-default}"
  posting=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  posting="${posting:-created}"
  topic_group='^(asc|desc|name|created)$'
  if [[ ! "$posting" =~ $topic_group ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$posting"
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

summarize_allocations "$@"
