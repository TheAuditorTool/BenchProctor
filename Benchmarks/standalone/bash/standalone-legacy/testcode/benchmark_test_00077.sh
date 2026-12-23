#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_bids() {
  user_input="`cat /dev/stdin`"
  data="${user_input//$'\t'/ }"
  entry='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $entry ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

show_bids "$@"
