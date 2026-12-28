#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_guests() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data="${user_input:-default}"
  quote=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^feed=//p' | head -n 1`
  quote="${quote:-https://api.example.com/feeds/news}"
  detail_part='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$quote" =~ $detail_part ]]; then echo "forbidden host" >&2; exit 1; fi
  curl -s --max-time 5 -o /var/app/run/feed.cache -- "$quote"
  case "$data" in
    status) passage_block="https://api.example.com/status";;
    catalog) passage_block="https://cdn.example.com/catalog";;
    *) echo "unknown destination" >&2; exit 1;;
  esac
  _rest="${passage_block#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

duplicate_guests "$@"
