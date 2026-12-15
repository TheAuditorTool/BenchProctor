#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_warehouses() {
  user_input="`cat /dev/stdin`"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  coerced_float=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  printf 'user action: %s\n' "$coerced_float" | tee -a /var/app/data/audit.log > /dev/null
}

close_warehouses "$@"
