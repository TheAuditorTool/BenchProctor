#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_teams() {
  user_input="`cat /dev/stdin`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

resume_teams "$@"
