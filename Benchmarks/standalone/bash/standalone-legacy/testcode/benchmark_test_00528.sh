#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_transfers() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  cell="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$cell" in
    "{"*) data="${cell%"${cell##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  echo "$data" | xmllint --nonet - > /dev/null 2>&1
}

reopen_transfers "$@"
