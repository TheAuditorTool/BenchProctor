#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_shipments() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

review_shipments "$@"
