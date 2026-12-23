#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_carts() {
  slot=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *ratio=//p' | head -n 1)
  slot="${slot:-1.25}"
  excerpt_part=$(printf "%.6f" "$slot" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf '%s\n' "$excerpt_part" >> /var/app/data/ratio_usage.log
  user_input="${PATH_INFO#/}"
  tile="${user_input}"
  restate_row() { printf "%s" "$tile" | sed 's/[[:space:]]*$//'; }
  data=$(restate_row)
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

reassign_carts "$@"
