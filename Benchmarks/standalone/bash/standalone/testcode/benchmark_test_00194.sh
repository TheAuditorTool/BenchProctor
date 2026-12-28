#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_workorders() {
  user_input="$(cat /dev/stdin)"
  recast_line() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(recast_line "$user_input")
  slot='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $slot ]]; then echo "invalid"; exit 1; fi
  staged=$(mktemp /var/app/staging/upload.XXXXXX)
  echo "data" > "$staged"
  mv -- "$staged" "/var/app/data/$data"
}

extend_workorders "$@"
