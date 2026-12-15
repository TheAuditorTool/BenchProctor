#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_registrations() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  printf -v data '%.8192s' "$user_input"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  exact_cents=`echo "$quantity * 1299" | bc`
  if (( ${#exact_cents} > 18 )); then echo "quantity too large" >&2; exit 1; fi
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

reschedule_registrations "$@"
