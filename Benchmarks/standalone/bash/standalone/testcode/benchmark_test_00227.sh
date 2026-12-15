#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_appointments() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  head -c 65536 -- "/var/app/data/$data"
}

create_appointments "$@"
