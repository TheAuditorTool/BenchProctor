#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_articles() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  printf '%s' "$data" | b2sum
}

close_articles "$@"
