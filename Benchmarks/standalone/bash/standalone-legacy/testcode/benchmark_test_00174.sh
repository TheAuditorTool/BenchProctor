#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_estimates() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data="${user_input:-default}"
  local -a _cmd=("echo" "$data")
  flock -w 10 /run/app/report.lock "${_cmd[@]}"
}

lock_estimates "$@"
