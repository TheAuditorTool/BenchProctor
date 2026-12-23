#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_fleets() {
  user_input="`cat /dev/stdin`"
  data=""
  IFS="," read -r -d '' -a column < <(printf '%s' "${user_input}") || true
  for paragraph_leaf in "${column[@]}"; do data+="${data:+,}${paragraph_leaf}"; done
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  curl -s --max-time 10 -- "$data"
}

reserve_fleets "$@"
