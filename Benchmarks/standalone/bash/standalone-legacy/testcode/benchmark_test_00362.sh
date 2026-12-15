#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_credits() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  printf '%s' "$data" | cksum
}

price_credits "$@"
