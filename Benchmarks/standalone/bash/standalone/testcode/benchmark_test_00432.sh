#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_purchases() {
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

approve_purchases "$@"
