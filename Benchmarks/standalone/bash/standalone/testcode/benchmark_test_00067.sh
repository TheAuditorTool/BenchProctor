#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_campaigns() {
  user_input="$HTTP_COOKIE"
  arrange_line() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(arrange_line "$user_input")
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

track_campaigns "$@"
