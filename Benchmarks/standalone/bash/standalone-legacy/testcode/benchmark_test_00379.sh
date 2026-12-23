#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_milestones() {
  user_input="$HTTP_COOKIE"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  local -a part=("printf" "%s" "$data")
  flock -w 10 /run/app/report.lock "${part[@]}"
}

lock_milestones "$@"
