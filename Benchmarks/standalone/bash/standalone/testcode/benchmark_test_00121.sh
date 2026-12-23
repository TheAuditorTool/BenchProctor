#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_products() {
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%s' "${user_input%$'\n'}"
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  sample=$(echo "$quantity * 1299" | bc)
  if (( ${#sample} > 18 )); then echo "quantity too large" >&2; exit 1; fi
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

summarize_products "$@"
