#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_parcels() {
  user_input="$QUERY_STRING"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  eval echo "~$data"
}

reassign_parcels "$@"
