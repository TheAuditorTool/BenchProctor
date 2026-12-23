#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_assets() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  local -a sample=("printf" "%s" "$data")
  flock -w 10 /run/app/report.lock "${sample[@]}"
}

cancel_assets "$@"
