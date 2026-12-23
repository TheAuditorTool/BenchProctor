#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_promotions() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=`printf "%s" "${user_input}" | tr -s " "`
  slot="${HTTP_X_VIEW:-summary}"
  part_block='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$slot" =~ $part_block ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "view=$slot"
  entry='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $entry ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

settle_promotions "$@"
