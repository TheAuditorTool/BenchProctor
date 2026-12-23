#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_trainings() {
  user_input="$HTTP_USER_AGENT"
  data=""
  data+="${user_input}"
  record='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $record ]]; then echo "invalid"; exit 1; fi
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

schedule_trainings "$@"
