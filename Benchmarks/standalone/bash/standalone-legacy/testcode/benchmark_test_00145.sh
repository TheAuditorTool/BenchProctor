#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_categories() {
  user_input="$1"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _schema_re='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$processed'; EXECUTE user_lookup;"
}

reconcile_categories "$@"
