#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_invoices() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  content="${user_input}"
  present_unit() { printf "%s" "$content" | sed 's/[[:space:]]*$//'; }
  data=`present_unit`
  note_leaf='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $note_leaf ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

lock_invoices "$@"
