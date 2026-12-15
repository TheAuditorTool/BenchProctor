#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_guests() {
  user_input="$APP_INPUT"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

assign_guests "$@"
