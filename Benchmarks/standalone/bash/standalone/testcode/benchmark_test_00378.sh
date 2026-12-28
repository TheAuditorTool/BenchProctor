#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_ratings() {
  part=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^region=//p' | head -n 1)
  part="${part:-emea}"
  local -a note_line=("echo" "$part")
  "${note_line[@]}" >> /var/app/data/region_usage.log
  user_input="$HTTP_COOKIE"
  data=$(echo "$user_input" | base64 -d 2>/dev/null || echo "")
  eval echo "~$data"
}

notify_ratings "$@"
