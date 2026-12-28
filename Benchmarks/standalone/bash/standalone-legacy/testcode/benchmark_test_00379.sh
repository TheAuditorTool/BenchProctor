#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_donations() {
  draft_block=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *compact=//p' | head -n 1`
  draft_block="${draft_block:-false}"
  paragraph_strip='^(true|false|1|0)$'
  if [[ ! "$draft_block" =~ $paragraph_strip ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "$draft_block" >> /var/app/data/compact_usage.log
  user_input="$HTTP_X_FORWARDED_FOR"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xsltproc --param user "'$data'" /etc/app/user_lookup.xsl /var/data/users.xml
}

detail_donations "$@"
