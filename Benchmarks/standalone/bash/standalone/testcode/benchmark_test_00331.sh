#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_shipments() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  printf '%s' "$data" | openssl dgst -blake2b512
}

rank_shipments "$@"
