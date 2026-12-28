#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_tasks() {
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%s' "${user_input%$'\n'}"
  column_strip='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $column_strip ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

reschedule_tasks "$@"
