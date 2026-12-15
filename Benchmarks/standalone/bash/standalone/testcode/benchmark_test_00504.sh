#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_bids() {
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  printf '%s' "$data" | openssl dgst -sha3-256
}

update_bids "$@"
