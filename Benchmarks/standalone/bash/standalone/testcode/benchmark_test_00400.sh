#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_promotions() {
  user_input="$HTTP_HOST"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  printf '%s' "$data" | b2sum
}

schedule_promotions "$@"
