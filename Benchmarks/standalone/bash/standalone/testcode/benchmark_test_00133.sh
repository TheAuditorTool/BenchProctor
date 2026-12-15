#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_forecasts() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  printf '%s' "$data" | shasum -a 1
}

plan_forecasts "$@"
