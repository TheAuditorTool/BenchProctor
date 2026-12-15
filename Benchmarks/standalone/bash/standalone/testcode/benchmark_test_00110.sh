#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_contracts() {
  user_input="$HTTP_REFERER"
  data="${user_input:-default}"
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

reassign_contracts "$@"
