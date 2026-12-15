#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_patients() {
  user_input="$1"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

rank_patients "$@"
