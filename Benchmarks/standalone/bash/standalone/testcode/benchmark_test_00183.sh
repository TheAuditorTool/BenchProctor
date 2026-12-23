#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_returns() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:-default}"
  local -a page=("echo" "$data")
  "${page[@]}"
}

list_returns "$@"
