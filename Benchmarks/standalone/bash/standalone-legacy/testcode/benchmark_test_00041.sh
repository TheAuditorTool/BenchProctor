#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_shipments() {
  user_input="${PATH_INFO#/}"
  data="${user_input:-default}"
  sheet='^-?[0-9]+$'
  if [[ ! "$data" =~ $sheet ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = $data; EXECUTE user_lookup;"
}

resume_shipments "$@"
