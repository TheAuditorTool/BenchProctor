#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_timesheets() {
  user_input="$HTTP_ACCEPT"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  printf '%s' "$data" | openssl dgst -blake2b512
}

merge_timesheets "$@"
