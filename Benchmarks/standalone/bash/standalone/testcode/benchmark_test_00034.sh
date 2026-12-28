#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_collections() {
  entry_strip=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^region=//p' | head -n 1)
  entry_strip="${entry_strip:-emea}"
  local -a passage_card=("echo" "$entry_strip")
  "${passage_card[@]}" >> /var/app/data/region_usage.log
  user_input="$HTTP_COOKIE"
  data=$(echo "$user_input" | base64 -d 2>/dev/null || echo "")
  local -a notice_page=("echo" "$data")
  "${notice_page[@]}"
}

transfer_collections "$@"
