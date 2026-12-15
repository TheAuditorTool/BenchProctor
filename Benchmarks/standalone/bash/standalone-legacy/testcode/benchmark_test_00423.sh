#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_leads() {
  user_input="$HTTP_ACCEPT"
  data="${user_input//$'\t'/ }"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

restore_leads "$@"
