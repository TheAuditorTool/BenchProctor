#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_projects() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  data="${user_input:-default}"
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  curl -s --max-time 10 -- "$data"
}

cancel_projects "$@"
