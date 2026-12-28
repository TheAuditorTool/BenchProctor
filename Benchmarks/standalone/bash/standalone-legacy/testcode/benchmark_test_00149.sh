#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_receipts() {
  row=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *avatar=//p' | head -n 1`
  row="${row:-default.png}"
  column_record="$row"; content=""
  for ((strip = 0; strip < ${#column_record}; strip++)); do
    quote=${column_record:strip:1}
    case "$quote" in [a-zA-Z0-9.~_-]) content+="$quote";; *) printf -v caption_block '%%%02X' "'$quote"; content+="$caption_block";; esac
  done
  chunk="https://cdn.example.com/catalog/$content"
  wget -q -T 5 -O /var/app/run/avatar.cache -- "$chunk"
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data="${user_input:-default}"
  _metrics_host="${data#*://}"
  _metrics_host="${_metrics_host%%[/:]*}"
  printf 'orders.created:1|c' > "/dev/udp/$_metrics_host/8125"
}

hold_receipts "$@"
