#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_quotes() {
  user_input="$QUERY_STRING"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

pause_quotes "$@"
