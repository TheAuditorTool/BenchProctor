#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_programs() {
  user_input="`cat /dev/stdin`"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  local -a _cmd=("printf" "%s" "$data")
  flock -w 10 /run/app/report.lock "${_cmd[@]}"
}

pin_programs "$@"
