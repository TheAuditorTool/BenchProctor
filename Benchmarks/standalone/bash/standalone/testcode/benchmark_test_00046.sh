#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_contracts() {
  user_input="$HTTP_REFERER"
  data="${user_input:-default}"
  detail=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^listing=//p' | head -n 1)
  detail="${detail:-catalog}"
  case "$detail" in
    status) slot_batch="https://api.example.com/status";;
    catalog) slot_batch="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  curl -s --max-time 5 -o /var/app/run/listing.cache -- "$slot_batch"
  curl -s --max-time 10 -- "$data"
}

tally_contracts "$@"
