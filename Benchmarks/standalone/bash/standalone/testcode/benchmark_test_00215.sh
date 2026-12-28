#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_prescriptions() {
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

archive_prescriptions "$@"
