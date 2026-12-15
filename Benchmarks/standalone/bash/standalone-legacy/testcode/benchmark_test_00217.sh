#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_transfers() {
  user_input="$QUERY_STRING"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

assign_transfers "$@"
