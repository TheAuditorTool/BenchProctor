#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_shifts() {
  sentence=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *avatar=//p' | head -n 1)
  sentence="${sentence:-https://cdn.example.com/avatars/default.png}"
  snapshot_row='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$sentence" =~ $snapshot_row ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/avatar.cache -- "$sentence"
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a entry < <(printf '%s' "${user_input}") || true
  for block in "${entry[@]}"; do data+="${data:+,}${block}"; done
  case "$data" in
    status) listing_field="https://api.example.com/status";;
    catalog) listing_field="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _metrics_host="${listing_field#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

pin_shifts "$@"
