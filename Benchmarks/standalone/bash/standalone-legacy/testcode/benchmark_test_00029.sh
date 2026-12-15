#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_allocations() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data="${user_input//$'\t'/ }"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

detail_allocations "$@"
