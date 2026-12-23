#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_addresses() {
  user_input="$HTTP_ACCEPT"
  data="${user_input:0:1048576}"
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

schedule_addresses "$@"
