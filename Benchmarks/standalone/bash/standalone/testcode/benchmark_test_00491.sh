#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_returns() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

archive_returns "$@"
