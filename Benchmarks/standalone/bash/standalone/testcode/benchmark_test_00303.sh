#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_menus() {
  quote=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *ratio=//p' | head -n 1)
  quote="${quote:-1.25}"
  cell_record=$(printf "%.6f" "$quote" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  logger -t report-api "ratio=$cell_record"
  user_input="$(cat /dev/stdin)"
  sample_block="${user_input}"
  recast_group() { printf "%s" "$sample_block" | sed 's/[[:space:]]*$//'; }
  data=$(recast_group)
  extent_stack=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf '%s\n' "Action: $extent_stack" >> /var/app/data/actions.log
}

detail_menus "$@"
