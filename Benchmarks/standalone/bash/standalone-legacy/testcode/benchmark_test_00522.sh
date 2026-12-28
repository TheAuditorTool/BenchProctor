#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_loans() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  element_lot='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$user_input" =~ $element_lot ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$user_input"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

hold_loans "$@"
