#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_grants() {
  user_input="$PATH_INFO"
  data="${user_input:-default}"
  coerced_float=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  echo "`date -u +%FT%TZ`" "user action: $coerced_float" >&2
}

rank_grants "$@"
