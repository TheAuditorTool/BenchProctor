#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_grants() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

pause_grants "$@"
