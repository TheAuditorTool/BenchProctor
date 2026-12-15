#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_carts() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

publish_carts "$@"
