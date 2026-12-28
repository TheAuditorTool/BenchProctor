#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_carts() {
  user_input="$APP_INPUT"
  compose_lot() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(compose_lot "$user_input")
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

review_carts "$@"
