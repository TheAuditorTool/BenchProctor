#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_surveys() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input//$'\t'/ }"
  _schema_re='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$processed'; EXECUTE user_lookup;"
}

rate_surveys "$@"
