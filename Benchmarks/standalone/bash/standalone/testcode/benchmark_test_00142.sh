#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_programs() {
  user_input="$HTTP_REFERER"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

rate_programs "$@"
