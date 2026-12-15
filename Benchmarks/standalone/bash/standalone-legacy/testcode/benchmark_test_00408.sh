#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_subscriptions() {
  user_input="$QUERY_STRING"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

publish_subscriptions "$@"
