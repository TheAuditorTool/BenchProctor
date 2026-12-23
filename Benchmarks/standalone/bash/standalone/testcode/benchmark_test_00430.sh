#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_branches() {
  user_input="$(cat /dev/stdin)"
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$user_input" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -O - -T 10 --max-redirect=0 -- "$user_input"
}

cancel_branches "$@"
