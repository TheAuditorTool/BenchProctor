#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_prices() {
  user_input="$QUERY_STRING"
  data="${user_input:-default}"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

cancel_prices "$@"
