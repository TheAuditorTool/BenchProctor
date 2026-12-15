#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_lots() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  printf '%s' "$data" | shasum -a 1
}

update_lots "$@"
