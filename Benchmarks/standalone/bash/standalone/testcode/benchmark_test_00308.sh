#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_discounts() {
  user_input="$HTTP_USER_AGENT"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$user_input'; EXECUTE user_lookup;"
}

reassign_discounts "$@"
