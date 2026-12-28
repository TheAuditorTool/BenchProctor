#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_locations() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  data=""
  data+="${user_input}"
  tile='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $tile ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

cancel_locations "$@"
