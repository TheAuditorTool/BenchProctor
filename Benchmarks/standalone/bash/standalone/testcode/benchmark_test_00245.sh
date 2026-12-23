#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_expenses() {
  user_input="$QUERY_STRING"
  data=$(printf "%b" "${user_input//%/\\x}")
  excerpt=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^theme=//p' | head -n 1)
  excerpt="${excerpt:-classic}"
  clause_piece='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$excerpt" =~ $clause_piece ]]; then echo "invalid"; exit 1; fi
  printf 'X-Theme: %s\r\n' "$excerpt"
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

hold_expenses "$@"
