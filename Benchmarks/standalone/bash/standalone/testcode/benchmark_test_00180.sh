#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_fleets() {
  user_input="$HTTP_REFERER"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

unlock_fleets "$@"
