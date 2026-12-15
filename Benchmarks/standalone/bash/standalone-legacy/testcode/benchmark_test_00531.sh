#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_trainings() {
  user_input="${HTTP_X_TAG%%, *}"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=`rstrip "$user_input"`
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

rate_trainings "$@"
