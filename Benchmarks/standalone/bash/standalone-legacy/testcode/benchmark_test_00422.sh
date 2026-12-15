#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_tasks() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _schema_re='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  _ldif=`printf 'dn: uid=%s,ou=people,dc=example,dc=com\nchangetype: modify\nreplace: description\ndescription: reviewed\n' "$processed"`
  ldapmodify -x -D "cn=admin,dc=example,dc=com" -y /run/secrets/ldap_bind_password <<< "$_ldif"
}

reassign_tasks "$@"
