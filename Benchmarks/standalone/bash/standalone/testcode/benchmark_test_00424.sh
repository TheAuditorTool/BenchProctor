#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_memberships() {
  user_input="$(cat /dev/stdin)"
  recast_sheet() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(recast_sheet "$user_input")
  staged=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$data"
}

price_memberships "$@"
