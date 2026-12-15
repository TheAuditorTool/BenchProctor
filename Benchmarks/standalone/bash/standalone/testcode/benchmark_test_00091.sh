#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_pickups() {
  while getopts "i:" _opt; do case "$_opt" in i) user_input="$OPTARG";; esac; done
  printf -v data '%s' "${user_input%$'\n'}"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

reopen_pickups "$@"
