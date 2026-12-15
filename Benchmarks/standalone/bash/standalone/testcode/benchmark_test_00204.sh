#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_timesheets() {
  user_input="$HTTP_COOKIE"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

schedule_timesheets "$@"
