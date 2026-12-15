#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_vendors() {
  user_input="$HTTP_COOKIE"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  local -a _cmd=("echo" "$data")
  "${_cmd[@]}"
}

create_vendors "$@"
