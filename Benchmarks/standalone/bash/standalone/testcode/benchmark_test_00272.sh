#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_quotes() {
  user_input="${HTTP_X_TAG%%, *}"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  local -a _cmd=("printf" "%s" "$data")
  "${_cmd[@]}"
}

duplicate_quotes "$@"
