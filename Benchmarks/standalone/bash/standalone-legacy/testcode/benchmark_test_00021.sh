#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_clinics() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data="${user_input//$'\t'/ }"
  _url_re='^(https://(api\.example\.com|cdn\.example\.com)(:443)?|http://(api\.example\.com|cdn\.example\.com)(:80)?)(/[!-Z^-~]*)?$'
  if [[ ! "$data" =~ $_url_re ]]; then echo "forbidden host" >&2; exit 1; fi
  wget -q -O - -T 10 --max-redirect=0 -- "$data"
}

price_clinics "$@"
