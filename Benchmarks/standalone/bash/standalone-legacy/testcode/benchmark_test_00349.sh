#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_receipts() {
  user_input="$HTTP_ACCEPT"
  if cell=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$cell"
  else
    data="${user_input}"
  fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

cancel_receipts "$@"
