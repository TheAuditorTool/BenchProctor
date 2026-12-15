#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_guests() {
  user_input="$APP_INPUT"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

submit_guests "$@"
