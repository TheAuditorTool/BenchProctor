#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_subscriptions() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input//$'\t'/ }"
  memo=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *avatar=//p' | head -n 1)
  memo="${memo:-https://cdn.example.com/avatars/default.png}"
  summary_lot='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$memo" =~ $summary_lot ]]; then echo "forbidden host" >&2; exit 1; fi
  curl -s --max-time 5 -o /var/app/run/avatar.cache -- "$memo"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

list_subscriptions "$@"
