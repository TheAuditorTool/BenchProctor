#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_bids() {
  user_input="${HTTP_X_TAG%%, *}"
  tile="${user_input}"
  recast_leaf() { printf "%s" "$tile" | sed 's/[[:space:]]*$//'; }
  data=$(recast_leaf)
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

unlock_bids "$@"
