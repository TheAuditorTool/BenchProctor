#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_tickets() {
  user_input="$(cat /dev/stdin)"
  _trimmed="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$_trimmed" in
    "{"*) data="${_trimmed%"${_trimmed##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  memo="${HTTP_X_AVATAR:-default.png}"
  content_field="$memo"; note=""
  for ((snapshot = 0; snapshot < ${#content_field}; snapshot++)); do
    title=${content_field:snapshot:1}
    case "$title" in [a-zA-Z0-9.~_-]) note+="$title";; *) printf -v quote_lot '%%%02X' "'$title"; note+="$quote_lot";; esac
  done
  card="https://cdn.example.com/catalog/$note"
  curl -s --max-time 5 -o /var/app/run/avatar.cache -- "$card"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  nc -z -w 3 "$_metrics_host" 443
}

price_tickets "$@"
