#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_timesheets() {
  user_input="$HTTP_REFERER"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

price_timesheets "$@"
