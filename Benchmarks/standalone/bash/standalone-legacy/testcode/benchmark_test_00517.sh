#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_visits() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  printf -v data '%s' "${user_input%$'\n'}"
  case "$data" in
    status) element="https://api.example.com/status";;
    catalog) element="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _rest="${element#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

confirm_visits "$@"
