#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_leads() {
  user_input="$HTTP_COOKIE"
  if [[ ! "$user_input" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$user_input
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

track_leads "$@"
