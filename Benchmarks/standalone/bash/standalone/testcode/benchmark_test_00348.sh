#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_kits() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  printf -v data '%s' "${user_input%$'\n'}"
  notice='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $notice ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

update_kits "$@"
