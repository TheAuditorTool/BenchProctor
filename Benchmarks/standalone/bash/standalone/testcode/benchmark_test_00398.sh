#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_payouts() {
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%s' "${user_input%$'\n'}"
  _schema_re='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$processed")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

pause_payouts "$@"
