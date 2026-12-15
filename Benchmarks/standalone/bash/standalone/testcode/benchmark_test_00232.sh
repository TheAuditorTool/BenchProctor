#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_subscriptions() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  rstrip() { local _v="$1"; printf "%s" "${_v%"${_v##*[![:space:]]}"}"; }
  data=$(rstrip "$user_input")
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  exact_cents=$(echo "$quantity * 1299" | bc)
  if (( ${#exact_cents} > 18 )); then echo "quantity too large" >&2; exit 1; fi
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

archive_subscriptions "$@"
