#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_itineraries() {
  user_input="`cat /dev/stdin`"
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$user_input" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$user_input"
  ldapsearch -x -b "dc=example,dc=com" "uid=$processed"
}

activate_itineraries "$@"
