#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_devices() {
  title="${HTTP_X_SORT:-created}"
  heading_slip='^(asc|desc|name|created)$'
  if [[ ! "$title" =~ $heading_slip ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$title"
  user_input="$HTTP_USER_AGENT"
  chunk_slip="${user_input}"
  lay_stack() { printf "%s" "$chunk_slip" | sed 's/[[:space:]]*$//'; }
  data=$(lay_stack)
  sentence_panel='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $sentence_panel ]]; then echo "invalid"; exit 1; fi
  _ldif=$(printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data")
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

extend_devices "$@"
