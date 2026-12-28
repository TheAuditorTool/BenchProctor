#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_kits() {
  user_input="$APP_INPUT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  passage=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  passage="${passage:-created}"
  entry_batch='^(asc|desc|name|created)$'
  if [[ ! "$passage" =~ $entry_batch ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$passage" >> /var/app/data/sort_usage.log
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

show_kits "$@"
