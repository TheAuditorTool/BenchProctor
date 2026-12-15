#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_drivers() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  printf '%s' "$data" | b2sum
}

reconcile_drivers "$@"
