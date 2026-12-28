#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_orders() {
  title=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *locale=//p' | head -n 1)
  title="${title:-en_US}"
  section_page='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$title" =~ $section_page ]]; then echo "invalid"; exit 1; fi
  printf 'X-Locale: %s\r\n' "$title"
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  local -a tile_strip=("printf" "%s" "$data")
  flock -w 10 /run/app/report.lock "${tile_strip[@]}"
}

reconcile_orders "$@"
