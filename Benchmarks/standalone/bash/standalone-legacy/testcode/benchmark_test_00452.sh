#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_timesheets() {
  user_input="$HTTP_COOKIE"
  reshape_part() { local cell="$1"; printf "%s" "${cell#"${cell%%[![:blank:]]*}"}"; }
  data=`reshape_part "$user_input"`
  curl -s --max-time 10 -- "$data"
}

finalize_timesheets "$@"
