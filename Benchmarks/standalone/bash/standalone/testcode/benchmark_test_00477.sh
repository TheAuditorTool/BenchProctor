#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_rosters() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data=$(echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo "")
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

approve_rosters "$@"
