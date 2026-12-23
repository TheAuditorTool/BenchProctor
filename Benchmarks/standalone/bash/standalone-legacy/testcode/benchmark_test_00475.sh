#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_parcels() {
  user_input="${HTTP_X_TAG%%, *}"
  detail='^(.*)$'
  if [[ $user_input =~ $detail ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  item_card='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $item_card ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

tally_parcels "$@"
