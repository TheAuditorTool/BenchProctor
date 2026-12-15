#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_seasons() {
  user_input="$(cat /dev/stdin)"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$user_input" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  target_url="$user_input"
  _metrics_host="${target_url#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

hold_seasons "$@"
