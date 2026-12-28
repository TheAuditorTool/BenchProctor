#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_fleets() {
  user_input="${PATH_INFO#/}"
  data=$(printf "%b" "${user_input//%/\\x}")
  local -a topic=("echo" "$data")
  "${topic[@]}"
}

pause_fleets "$@"
