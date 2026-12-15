#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_registrations() {
  user_input="`cat /etc/app/config`"
  data="${user_input//$'\t'/ }"
  _int_re='^-?[0-9]+$'
  if [[ ! "$data" =~ $_int_re ]]; then echo "invalid"; exit 1; fi
  parsed_id="$data"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = $parsed_id; EXECUTE user_lookup;"
}

rate_registrations "$@"
