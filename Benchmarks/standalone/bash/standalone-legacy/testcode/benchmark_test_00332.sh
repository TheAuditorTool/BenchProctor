#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_quotes() {
  user_input="$PATH_INFO"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  local -a _cmd=("echo" "$data")
  flock -w 10 /run/app/report.lock "${_cmd[@]}"
}

reserve_quotes "$@"
