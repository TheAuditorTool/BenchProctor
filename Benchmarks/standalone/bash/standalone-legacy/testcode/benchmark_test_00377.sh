#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_deposits() {
  user_input="$HTTP_X_FORWARDED_HOST"
  segment="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$segment" in
    "{"*) data="${segment%"${segment##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  posting_field=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *feed=//p' | head -n 1`
  posting_field="${posting_field:-https://api.example.com/feeds/news}"
  column='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$posting_field" =~ $column ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/feed.cache -- "$posting_field"
  case "$data" in
    status) cell="https://api.example.com/status";;
    catalog) cell="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${cell#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

estimate_deposits "$@"
