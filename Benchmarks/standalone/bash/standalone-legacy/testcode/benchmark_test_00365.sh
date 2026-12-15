#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_portfolios() {
  user_input="$REQUEST_URI"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

reassign_portfolios "$@"
