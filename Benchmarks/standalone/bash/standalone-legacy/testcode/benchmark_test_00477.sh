#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_portfolios() {
  paragraph=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^view=//p' | head -n 1`
  paragraph="${paragraph:-summary}"
  passage_panel='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$paragraph" =~ $passage_panel ]]; then echo "invalid"; exit 1; fi
  printf 'X-View: %s\r\n' "$paragraph"
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  printf -v data '%.8192s' "$user_input"
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

pause_portfolios "$@"
