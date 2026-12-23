#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_units() {
  user_input="$HTTP_COOKIE"
  data="${user_input:-default}"
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

reconcile_units "$@"
