#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_discounts() {
  user_input="$HTTP_X_FORWARDED_FOR"
  tile='^(.*)$'
  if [[ $user_input =~ $tile ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  notice_item='^[a-zA-Z0-9 #%()*,.=\_|-]+$'
  if [[ ! "$data" =~ $notice_item ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

batch_discounts "$@"
