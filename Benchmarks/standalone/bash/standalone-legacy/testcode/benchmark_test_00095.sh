#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_vehicles() {
  user_input="$HTTP_REFERER"
  data="${user_input//$'\t'/ }"
  entry='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $entry ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

activate_vehicles "$@"
