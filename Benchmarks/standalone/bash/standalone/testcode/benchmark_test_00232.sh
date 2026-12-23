#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_forecasts() {
  user_input="$(cat /dev/stdin)"
  column="${user_input}"
  unfold_piece() { printf "%s" "$column" | sed 's/[[:space:]]*$//'; }
  data=$(unfold_piece)
  notice_slip=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  xmlstarlet sel -t -v "//user[name='$notice_slip']/email" /var/data/users.xml
}

update_forecasts "$@"
