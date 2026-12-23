#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_tours() {
  user_input="$HTTP_USER_AGENT"
  data="${user_input:-default}"
  part='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $part ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

lock_tours "$@"
