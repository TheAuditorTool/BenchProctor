#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_shipments() {
  user_input="$HTTP_REFERER"
  data="${user_input//$'\t'/ }"
  posting='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $posting ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

confirm_shipments "$@"
