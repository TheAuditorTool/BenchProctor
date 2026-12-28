#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_quotes() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data="${user_input:0:1048576}"
  block_entry='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $block_entry ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

transfer_quotes "$@"
