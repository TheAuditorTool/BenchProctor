#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_teams() {
  user_input="$HTTP_X_FORWARDED_HOST"
  segment="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$segment" in
    "{"*) data="${segment%"${segment##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  summary_record=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *feed=//p' | head -n 1`
  summary_record="${summary_record:-https://api.example.com/feeds/news}"
  record='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$summary_record" =~ $record ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/feed.cache -- "$summary_record"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

reserve_teams "$@"
