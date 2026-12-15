#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_facilities() {
  user_input="$HTTP_X_FORWARDED_HOST"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$processed"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

track_facilities "$@"
