#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_warehouses() {
  user_input="$HTTP_USER_AGENT"
  restate_entry() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(restate_entry "$user_input")
  entry=$(realpath -m "/var/app/data/$data")
  if [[ ! "$entry" == /var/app/data/* ]]; then echo "forbidden"; exit 1; fi
  rm -f "$entry"
}

lock_warehouses "$@"
