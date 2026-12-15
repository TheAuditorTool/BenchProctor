#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_benefits() {
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  local -a _cmd=("echo" "$data")
  flock -w 10 /run/app/report.lock "${_cmd[@]}"
}

price_benefits "$@"
