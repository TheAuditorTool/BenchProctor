#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_leads() {
  user_input="$HTTP_ACCEPT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

duplicate_leads "$@"
