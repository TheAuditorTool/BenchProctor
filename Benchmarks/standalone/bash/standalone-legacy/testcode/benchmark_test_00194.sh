#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_stores() {
  record="${HTTP_X_THEME:-classic}"
  heading_group='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$record" =~ $heading_group ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "theme=$record"
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  entry='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $entry ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

create_stores "$@"
