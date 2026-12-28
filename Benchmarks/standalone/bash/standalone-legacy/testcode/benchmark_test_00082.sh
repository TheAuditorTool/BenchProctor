#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_drivers() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  printf -v data '%s' "${user_input%$'\n'}"
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

confirm_drivers "$@"
