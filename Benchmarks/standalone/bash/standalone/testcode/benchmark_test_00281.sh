#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_guests() {
  user_input="$(cat /dev/stdin)"
  if page=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$page"
  else
    data="${user_input}"
  fi
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

pause_guests "$@"
