#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_venues() {
  user_input="$PATH_INFO"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

unlock_venues "$@"
