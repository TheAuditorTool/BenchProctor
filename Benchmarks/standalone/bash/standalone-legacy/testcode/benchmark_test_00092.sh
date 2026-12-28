#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_rosters() {
  user_input="$APP_INPUT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  posting=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *sort=//p' | head -n 1`
  posting="${posting:-created}"
  portion_tile='^(asc|desc|name|created)$'
  if [[ ! "$posting" =~ $portion_tile ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$posting" >> /var/app/data/sort_usage.log
  summary='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $summary ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

batch_rosters "$@"
