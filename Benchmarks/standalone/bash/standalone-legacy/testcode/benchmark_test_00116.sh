#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_proposals() {
  content=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1`
  content="${content:-en_US}"
  panel_stack='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$content" =~ $panel_stack ]]; then echo "invalid"; exit 1; fi
  printf 'X-Locale: %s\r\n' "$content"
  user_input="$HTTP_USER_AGENT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

merge_proposals "$@"
