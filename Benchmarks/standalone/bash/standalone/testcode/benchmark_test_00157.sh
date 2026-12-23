#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_refunds() {
  user_input="$HTTP_REFERER"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  local -a entry=("printf" "%s" "$data")
  "${entry[@]}"
}

split_refunds "$@"
