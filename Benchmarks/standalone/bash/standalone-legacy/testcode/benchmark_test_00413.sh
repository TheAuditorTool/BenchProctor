#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_clinics() {
  user_input="`cat /etc/app/config`"
  printf -v data '%s' "${user_input%$'\n'}"
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

submit_clinics "$@"
