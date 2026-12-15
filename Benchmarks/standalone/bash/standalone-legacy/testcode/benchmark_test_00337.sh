#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_prices() {
  user_input="$HTTP_COOKIE"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  echo "$data,data,row" >> /var/data/output.csv
}

reassign_prices "$@"
