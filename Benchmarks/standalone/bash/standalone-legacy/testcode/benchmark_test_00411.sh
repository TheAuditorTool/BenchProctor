#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_benefits() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  eval echo "~$data"
}

pin_benefits "$@"
