#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_vendors() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

notify_vendors "$@"
