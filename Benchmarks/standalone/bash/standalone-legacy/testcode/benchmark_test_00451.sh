#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_teams() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _enum_re='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $_enum_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  printf '%s\n' "Action: $processed" >> /var/app/data/actions.log
}

lock_teams "$@"
