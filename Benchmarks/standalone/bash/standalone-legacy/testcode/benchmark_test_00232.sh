#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_surveys() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  _url_re='^https?://(api\.example\.com|cdn\.example\.com).*$'
  if [[ ! "$user_input" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -O - -T 10 --max-redirect=0 -- "$user_input"
}

update_surveys "$@"
