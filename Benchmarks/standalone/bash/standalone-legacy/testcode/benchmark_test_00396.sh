#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_credits() {
  user_input="$HTTP_USER_AGENT"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  printf '%s' "$data" | shasum -a 512
}

track_credits "$@"
