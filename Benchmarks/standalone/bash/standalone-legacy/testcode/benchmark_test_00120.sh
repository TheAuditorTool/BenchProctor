#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_reservations() {
  segment=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *threshold=//p' | head -n 1`
  segment="${segment:-0.5}"
  entry_batch=`printf "%.6f" "$segment" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  logger -t report-api "threshold=$entry_batch"
  user_input="`cat /dev/stdin`"
  extent='^(.*)$'
  if [[ $user_input =~ $extent ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

review_reservations "$@"
