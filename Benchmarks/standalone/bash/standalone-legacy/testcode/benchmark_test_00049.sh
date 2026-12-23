#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_portfolios() {
  user_input="$QUERY_STRING"
  paragraph="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$paragraph" in
    "{"*) data="${paragraph%"${paragraph##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  printf '%s' "$data" | openssl dgst -sha3-256
}

pin_portfolios "$@"
