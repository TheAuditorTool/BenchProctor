#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_batches() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  data+="${user_input}"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

detail_batches "$@"
