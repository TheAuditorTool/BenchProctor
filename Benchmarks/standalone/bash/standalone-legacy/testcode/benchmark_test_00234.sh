#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_assets() {
  extent=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *threshold=//p' | head -n 1`
  extent="${extent:-0.5}"
  text_line=`printf "%.6f" "$extent" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  logger -t report-api "threshold=$text_line"
  user_input="`cat /dev/stdin`"
  block='^(.*)$'
  if [[ $user_input =~ $block ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  phrase=`echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  echo "`date -u +%FT%TZ`" "user action: $phrase" >&2
}

suspend_assets "$@"
