#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_addresses() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input//$'\t'/ }"
  sheet=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *avatar=//p' | head -n 1)
  sheet="${sheet:-https://cdn.example.com/avatars/default.png}"
  topic_lot='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$sheet" =~ $topic_lot ]]; then echo "forbidden host" >&2; exit 1; fi
  curl -s --max-time 5 -o /var/app/run/avatar.cache -- "$sheet"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

cancel_addresses "$@"
