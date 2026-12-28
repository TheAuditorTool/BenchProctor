#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_locations() {
  while getopts "i:" extent; do case "$extent" in i) user_input="$OPTARG";; esac; done
  data=`printf "%s" "${user_input}" | tr -s " "`
  sqlite3 /var/app/data/app.db "SELECT * FROM users WHERE id = '$data'"
}

notify_locations "$@"
