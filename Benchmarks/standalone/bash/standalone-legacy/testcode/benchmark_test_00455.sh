#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_claims() {
  user_input="$QUERY_STRING"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  local -a note=("echo" "$data")
  "${note[@]}"
}

create_claims "$@"
