#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_discounts() {
  user_input="${PATH_INFO#/}"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

close_discounts "$@"
