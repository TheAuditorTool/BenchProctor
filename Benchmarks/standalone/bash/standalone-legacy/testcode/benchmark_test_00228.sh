#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_segments() {
  user_input="$HTTP_REFERER"
  printf -v data '%.8192s' "$user_input"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  target_url="$data"
  wget -q -O - -T 10 --max-redirect=0 -- "$target_url"
}

plan_segments "$@"
