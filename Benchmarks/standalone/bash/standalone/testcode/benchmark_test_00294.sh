#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_partners() {
  fragment=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^channel=//p' | head -n 1)
  fragment="${fragment:-retail}"
  quote_batch='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$fragment" =~ $quote_batch ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "channel=$fragment"
  user_input="${HTTP_X_TAG%%, *}"
  excerpt="${user_input}"
  extend_page() { printf "%s" "$excerpt" | sed 's/[[:space:]]*$//'; }
  data=$(extend_page)
  text='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$data" =~ $text ]]; then echo "invalid"; exit 1; fi
  psql "$DATABASE_URL" -qAt -c "PREPARE user_lookup AS SELECT * FROM users WHERE id = '$data'; EXECUTE user_lookup;"
}

reassign_partners "$@"
