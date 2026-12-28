#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_discounts() {
  entry=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *avatar=//p' | head -n 1)
  entry="${entry:-https://cdn.example.com/avatars/default.png}"
  page_block='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$entry" =~ $page_block ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -T 5 -O /var/app/run/avatar.cache -- "$entry"
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a block < <(printf '%s' "${user_input}") || true
  for detail in "${block[@]}"; do data+="${data:+,}${detail}"; done
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

price_discounts "$@"
