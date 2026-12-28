#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_vehicles() {
  user_input="`cat /dev/stdin`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  piece_card=`echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  printf 'user action: %s\n' "$piece_card" | tee -a /var/app/data/audit.log > /dev/null
}

reconcile_vehicles "$@"
