#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_shipments() {
  user_input="$PATH_INFO"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

archive_shipments "$@"
