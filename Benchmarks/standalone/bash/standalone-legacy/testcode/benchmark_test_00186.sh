#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_reviews() {
  user_input="`cat /dev/stdin`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  caption=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  printf '%s\n' "Action: $caption" >> /var/app/data/actions.log
}

submit_reviews "$@"
