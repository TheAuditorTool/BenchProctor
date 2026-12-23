#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_listings() {
  user_input="`cat /dev/stdin`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  detail=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  xmlstarlet sel -t -v "//user[name='$detail']/email" /var/data/users.xml
}

duplicate_listings "$@"
