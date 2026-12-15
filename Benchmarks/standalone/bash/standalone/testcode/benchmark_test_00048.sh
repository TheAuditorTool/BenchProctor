#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_badges() {
  user_input="$(cat /dev/stdin)"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  cat "/var/app/data/$data"
}

restore_badges "$@"
