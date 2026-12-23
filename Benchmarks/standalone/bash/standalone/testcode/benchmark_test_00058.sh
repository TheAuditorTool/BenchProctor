#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_units() {
  sheet=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *feed=//p' | head -n 1)
  sheet="${sheet:-https://api.example.com/feeds/news}"
  row_strip='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$sheet" =~ $row_strip ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/feed.cache -- "$sheet"
  user_input="$HTTP_X_FORWARDED_HOST"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  title="$data"; note=""
  for ((notice = 0; notice < ${#title}; notice++)); do
    note_extent=${title:notice:1}
    case "$note_extent" in [a-zA-Z0-9.~_-]) note+="$note_extent";; *) printf -v snapshot '%%%02X' "'$note_extent"; note+="$snapshot";; esac
  done
  card="https://cdn.example.com/catalog/$note"
  curl -s --max-time 10 -- "$card"
}

notify_units "$@"
