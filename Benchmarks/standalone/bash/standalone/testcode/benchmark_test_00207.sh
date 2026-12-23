#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_portfolios() {
  user_input="$HTTP_ACCEPT"
  segment="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$segment" in
    "{"*) data="${segment%"${segment##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  quote_block=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *view=//p' | head -n 1)
  quote_block="${quote_block:-summary}"
  caption='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$quote_block" =~ $caption ]]; then echo "invalid"; exit 1; fi
  printf 'X-View: %s\r\n' "$quote_block"
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

reopen_portfolios "$@"
