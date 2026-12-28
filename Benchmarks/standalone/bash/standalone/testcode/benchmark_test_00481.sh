#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_kits() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input:-default}"
  extent_column=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  echo "$(date -u +%FT%TZ)" "user action: $extent_column" >&2
}

finalize_kits "$@"
