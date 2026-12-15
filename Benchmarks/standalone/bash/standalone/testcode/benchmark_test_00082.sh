#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_programs() {
  user_input="$REQUEST_URI"
  data="${user_input:0:1048576}"
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

pin_programs "$@"
