#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_partners() {
  user_input="$REQUEST_URI"
  data="${user_input:-default}"
  local -a _cmd=("printf" "%s" "$data")
  flock -w 10 /run/app/report.lock "${_cmd[@]}"
}

restore_partners "$@"
