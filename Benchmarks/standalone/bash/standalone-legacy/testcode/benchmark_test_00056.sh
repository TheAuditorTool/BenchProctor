#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_vouchers() {
  user_input="$QUERY_STRING"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

confirm_vouchers "$@"
