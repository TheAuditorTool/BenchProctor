#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_vendors() {
  portion=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^channel=//p' | head -n 1)
  portion="${portion:-retail}"
  segment_item='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$portion" =~ $segment_item ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "channel=$portion"
  user_input="${HTTP_X_TAG%%, *}"
  excerpt="${user_input}"
  extend_leaf() { printf "%s" "$excerpt" | sed 's/[[:space:]]*$//'; }
  data=$(extend_leaf)
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

prioritize_vendors "$@"
