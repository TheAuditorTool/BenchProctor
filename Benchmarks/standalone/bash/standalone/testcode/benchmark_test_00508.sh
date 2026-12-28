#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_customers() {
  user_input="$HTTP_REFERER"
  data=$(printf "%b" "${user_input//%/\\x}")
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

hold_customers "$@"
