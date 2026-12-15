#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_customers() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:0:1048576}"
  processed=$(echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  echo "$(date -u +%FT%TZ)" "user action: $processed" >&2
}

pause_customers "$@"
