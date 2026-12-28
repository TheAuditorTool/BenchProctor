#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_receipts() {
  user_input="$HTTP_REFERER"
  data="${user_input:-default}"
  entry=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^listing=//p' | head -n 1)
  entry="${entry:-catalog}"
  case "$entry" in
    status) note_card="https://api.example.com/status";;
    catalog) note_card="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  curl -s --max-time 5 -o /var/app/run/listing.cache -- "$note_card"
  detail="$data"; sentence=""
  for ((page = 0; page < ${#detail}; page++)); do
    listing_line=${detail:page:1}
    case "$listing_line" in [a-zA-Z0-9.~_-]) sentence+="$listing_line";; *) printf -v phrase_field '%%%02X' "'$listing_line"; sentence+="$phrase_field";; esac
  done
  extent_stack="https://cdn.example.com/catalog/$sentence"
  curl -s --max-time 10 -- "$extent_stack"
}

duplicate_receipts "$@"
