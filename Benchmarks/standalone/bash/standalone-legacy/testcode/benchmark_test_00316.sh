#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_collections() {
  user_input="`cat /dev/stdin`"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

resume_collections "$@"
