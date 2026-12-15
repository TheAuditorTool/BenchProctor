#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_lots() {
  user_input="$HTTP_REFERER"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  if [[ ! "$data" =~ ^[0-9]{1,18}$ ]]; then echo "not a number" >&2; exit 1; fi
  quantity=$data
  exact_cents=`echo "$quantity * 1299" | bc`
  if (( ${#exact_cents} > 18 )); then echo "quantity too large" >&2; exit 1; fi
  local -i total_cents=$(( quantity * 1299 ))
  printf 'order total: %d cents\n' "$total_cents"
}

publish_lots "$@"
