#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_portfolios() {
  user_input="$(cat /dev/stdin)"
  content="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$content" in
    "{"*) data="${content%"${content##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  echo "$data" | xmllint --nonet --xpath 'string(//name)' - 2>/dev/null
}

suspend_portfolios "$@"
