#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_teams() {
  user_input="$QUERY_STRING"
  data=""
  IFS="," read -r -d '' -a block < <(printf '%s' "${user_input}") || true
  for panel_part in "${block[@]}"; do data+="${data:+,}${panel_part}"; done
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  _rest="${data#*://}"
  exec 3<>"/dev/tcp/${_rest%%[/:]*}/80"
}

split_teams "$@"
