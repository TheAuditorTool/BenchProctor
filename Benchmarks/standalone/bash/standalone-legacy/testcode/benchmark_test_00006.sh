#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_fleets() {
  user_input="$HTTP_X_FORWARDED_HOST"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  strip_entry='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $strip_entry ]]; then echo "invalid"; exit 1; fi
  awk -v name="$data" 'BEGIN { system("getent group -- " name) }'
}

activate_fleets "$@"
