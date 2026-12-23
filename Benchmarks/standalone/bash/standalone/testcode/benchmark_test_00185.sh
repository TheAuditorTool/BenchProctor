#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_events() {
  user_input="$(cat /dev/stdin)"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$user_input" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -O - -T 10 --max-redirect=0 -- "$user_input"
}

schedule_events "$@"
