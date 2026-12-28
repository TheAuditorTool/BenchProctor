#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_installments() {
  user_input="${HTTP_X_TAG%%, *}"
  if piece=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$piece"
  else
    data="${user_input}"
  fi
  record_strip="${HTTP_X_FEED:-https://api.example.com/feeds/news}"
  strip='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$record_strip" =~ $strip ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/feed.cache -- "$record_strip"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

merge_installments "$@"
