#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_products() {
  user_input="$HTTP_ACCEPT"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

unlock_products "$@"
