#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_enrollments() {
  user_input="$HTTP_X_FORWARDED_FOR"
  summary_field='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$user_input" =~ $summary_field ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$user_input"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

extend_enrollments "$@"
