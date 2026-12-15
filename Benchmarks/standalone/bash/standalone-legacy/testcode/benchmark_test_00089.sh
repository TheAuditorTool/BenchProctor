#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_portfolios() {
  user_input="`cat /dev/stdin`"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  case "$data" in
    status) target_url="https://api.example.com/status";;
    catalog) target_url="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _rest="${target_url#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

settle_portfolios "$@"
