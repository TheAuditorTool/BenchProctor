#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_assets() {
  user_input="$HTTP_REFERER"
  data="${user_input:-default}"
  local -a _cmd=("printf" "%s" "$data")
  "${_cmd[@]}"
}

split_assets "$@"
