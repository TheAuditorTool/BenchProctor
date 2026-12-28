#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_units() {
  user_input="$HTTP_ORIGIN"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  curl -s --max-time 10 -- "$data"
}

pin_units "$@"
