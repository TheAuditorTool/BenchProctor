#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_visits() {
  user_input="$APP_INPUT"
  regroup_stack() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`regroup_stack "$user_input"`
  case "$data" in config.json|index.html|readme.md) tile_stack="/var/app/data/$data";; *) echo "forbidden"; exit 1;; esac
  head -c 65536 -- "$tile_stack"
}

transfer_visits "$@"
