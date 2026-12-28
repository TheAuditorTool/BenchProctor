#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_coupons() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data="${user_input:-default}"
  slot=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^feed=//p' | head -n 1`
  slot="${slot:-https://api.example.com/feeds/news}"
  detail_tile='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$slot" =~ $detail_tile ]]; then echo "forbidden host" >&2; exit 1; fi
  curl -s --max-time 5 -o /var/app/run/feed.cache -- "$slot"
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

reassign_coupons "$@"
