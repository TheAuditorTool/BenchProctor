#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_milestones() {
  user_input="${PATH_INFO#/}"
  data="${user_input:-default}"
  memo='^[a-zA-Z0-9 #'\''.;=_-]+$'
  if [[ ! "$data" =~ $memo ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

archive_milestones "$@"
