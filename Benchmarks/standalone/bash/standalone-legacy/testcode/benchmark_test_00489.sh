#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_menus() {
  user_input="$PATH_INFO"
  data=`printf "%s" "${user_input}" | tr -s " "`
  coerced_float=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  printf '%s\n' "Action: $coerced_float" >> /var/app/data/actions.log
}

activate_menus "$@"
