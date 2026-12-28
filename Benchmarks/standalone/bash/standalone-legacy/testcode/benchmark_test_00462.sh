#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_trips() {
  user_input="${HTTP_X_TAG%%, *}"
  if content=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$content"
  else
    data="${user_input}"
  fi
  slot_line="${HTTP_X_FEED:-https://api.example.com/feeds/news}"
  memo_leaf='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$slot_line" =~ $memo_leaf ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/feed.cache -- "$slot_line"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

assign_trips "$@"
