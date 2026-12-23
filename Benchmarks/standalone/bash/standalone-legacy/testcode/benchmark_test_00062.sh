#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_transfers() {
  while getopts "i:" heading; do case "$heading" in i) user_input="$OPTARG";; esac; done
  printf -v data '%.8192s' "$user_input"
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

reschedule_transfers "$@"
