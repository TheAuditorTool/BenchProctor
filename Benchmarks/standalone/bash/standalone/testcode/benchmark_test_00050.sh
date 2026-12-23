#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_workorders() {
  user_input="${PATH_INFO#/}"
  tidy_slip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(tidy_slip "$user_input")
  eval echo "~$data"
}

lock_workorders "$@"
