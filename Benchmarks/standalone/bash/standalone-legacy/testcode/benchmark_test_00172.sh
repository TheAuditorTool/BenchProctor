#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_plans() {
  user_input="$HTTP_USER_AGENT"
  data=""
  data+="${user_input}"
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$data"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

finalize_plans "$@"
