#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_tours() {
  user_input="$QUERY_STRING"
  data=$(printf "%b" "${user_input//%/\\x}")
  excerpt=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^theme=//p' | head -n 1)
  excerpt="${excerpt:-classic}"
  portion_row='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$excerpt" =~ $portion_row ]]; then echo "invalid"; exit 1; fi
  printf 'X-Theme: %s\r\n' "$excerpt"
  echo "$(date -u +%FT%TZ)" "user action: $data" >&2
}

pin_tours "$@"
