#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_rentals() {
  user_input="$HTTP_USER_AGENT"
  extend_field() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(extend_field "$user_input")
  rm -f "/var/app/data/$data"
}

duplicate_rentals "$@"
