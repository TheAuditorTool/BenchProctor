#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_packages() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

rank_packages "$@"
