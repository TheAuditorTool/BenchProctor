#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_leads() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  printf -v data '%s' "${user_input%$'\n'}"
  coerced_float=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  printf 'user action: %s\n' "$coerced_float" | tee -a /var/app/data/audit.log > /dev/null
}

activate_leads "$@"
