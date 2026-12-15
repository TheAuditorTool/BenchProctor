#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_parcels() {
  user_input="$REQUEST_URI"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  local -a _cmd=("echo" "$data")
  "${_cmd[@]}"
}

reassign_parcels "$@"
