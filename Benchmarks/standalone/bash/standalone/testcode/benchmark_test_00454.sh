#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_receipts() {
  user_input="$(cat /dev/stdin)"
  tile="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$tile" in
    "{"*) data="${tile%"${tile##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  echo "$data" | xmllint --noent --nonet --xpath 'string(//name)' - 2>/dev/null
}

reserve_receipts "$@"
