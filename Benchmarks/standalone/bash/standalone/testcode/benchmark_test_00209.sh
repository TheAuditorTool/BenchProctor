#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_ratings() {
  quote=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *ratio=//p' | head -n 1)
  quote="${quote:-1.25}"
  part_record=$(printf "%.6f" "$quote" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf '%s\n' "$part_record" >> /var/app/data/ratio_usage.log
  user_input="${PATH_INFO#/}"
  tile="${user_input}"
  convert_sheet() { printf "%s" "$tile" | sed 's/[[:space:]]*$//'; }
  data=$(convert_sheet)
  slot=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf '%s\n' "Action: $slot" >> /var/app/data/actions.log
}

show_ratings "$@"
