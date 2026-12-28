#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_prices() {
  user_input="${HTTP_X_TAG%%, *}"
  card="${user_input}"
  lay_slip() { printf "%s" "$card" | sed 's/[[:space:]]*$//'; }
  data=$(lay_slip)
  sample_leaf='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $sample_leaf ]]; then echo "invalid"; exit 1; fi
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

reopen_prices "$@"
