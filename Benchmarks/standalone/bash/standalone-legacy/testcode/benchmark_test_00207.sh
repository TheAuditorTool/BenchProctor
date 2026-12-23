#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_visits() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  _captured="${user_input}"
  make_reader() { printf "%s" "$_captured" | sed 's/[[:space:]]*$//'; }
  data=`make_reader`
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  passage=`echo "$quantity * 1299" | bc`
  if (( ${#passage} > 18 )); then echo "quantity too large" >&2; exit 1; fi
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

reserve_visits "$@"
