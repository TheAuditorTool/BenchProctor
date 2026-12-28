#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_payments() {
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  section='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $section ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

resume_payments "$@"
