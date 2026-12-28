#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_devices() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  printf -v data '%s' "${user_input%$'\n'}"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

finalize_devices "$@"
