#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_balances() {
  user_input="$(cat /dev/stdin)"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  printf '%s' "$data" | sha1sum
}

plan_balances "$@"
