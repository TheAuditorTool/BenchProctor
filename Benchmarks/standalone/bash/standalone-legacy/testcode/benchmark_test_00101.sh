#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_prices() {
  user_input="$QUERY_STRING"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

tally_prices "$@"
