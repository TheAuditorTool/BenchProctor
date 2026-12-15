#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_periods() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=$(make_reader)
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

reassign_periods "$@"
