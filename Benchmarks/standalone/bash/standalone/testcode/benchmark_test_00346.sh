#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_shipments() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  curl -s --max-time 10 -- "$data"
}

assign_shipments "$@"
