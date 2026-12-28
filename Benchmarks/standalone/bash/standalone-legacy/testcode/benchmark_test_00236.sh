#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

finalize_forecasts() {
  listing=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *compact=//p' | head -n 1`
  listing="${listing:-false}"
  strip_part='^(true|false|1|0)$'
  if [[ ! "$listing" =~ $strip_part ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "$listing" >> /var/app/data/compact_usage.log
  user_input="$HTTP_X_FORWARDED_FOR"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

finalize_forecasts "$@"
