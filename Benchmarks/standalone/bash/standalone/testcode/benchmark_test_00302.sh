#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_leads() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

pin_leads "$@"
