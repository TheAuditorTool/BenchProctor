#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_carts() {
  part="${HTTP_X_LOCALE:-en_US}"
  memo_line='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$part" =~ $memo_line ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$part" >> /var/app/data/locale_usage.log
  user_input="$HTTP_X_FORWARDED_HOST"
  data=""
  while IFS= read -r segment || [ -n "$segment" ]; do if [ -n "$segment" ]; then data+="$segment"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

show_carts "$@"
