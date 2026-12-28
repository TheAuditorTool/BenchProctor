#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_lots() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  while IFS= read -r piece || [ -n "$piece" ]; do if [ -n "$piece" ]; then data+="$piece"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

track_lots "$@"
