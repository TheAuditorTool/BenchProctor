#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_vehicles() {
  passage=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *channel=//p' | head -n 1`
  passage="${passage:-retail}"
  card_entry='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$passage" =~ $card_entry ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$passage" >> /var/app/data/channel_usage.log
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data="${user_input:0:1048576}"
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

pin_vehicles "$@"
