#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_leases() {
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  coerced_float=$(printf "%.6f" "$data" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  xmlstarlet sel -t -v "//user[name='$coerced_float']/email" /var/data/users.xml
}

pause_leases "$@"
