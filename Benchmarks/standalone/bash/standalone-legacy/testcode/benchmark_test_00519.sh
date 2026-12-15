#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_leases() {
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  echo "$data" | xmllint --noent --nonet - > /dev/null 2>&1
}

activate_leases "$@"
