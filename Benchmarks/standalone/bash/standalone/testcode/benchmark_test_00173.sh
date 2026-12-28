#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_seasons() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data="${user_input:-default}"
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

merge_seasons "$@"
