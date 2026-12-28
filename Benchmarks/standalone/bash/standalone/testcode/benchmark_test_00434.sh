#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_seasons() {
  phrase=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^channel=//p' | head -n 1)
  phrase="${phrase:-retail}"
  content_column='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$phrase" =~ $content_column ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "channel=$phrase"
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

review_seasons "$@"
