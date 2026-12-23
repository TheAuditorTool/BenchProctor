#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

archive_tenants() {
  user_input="$HTTP_REFERER"
  data=`printf "%b" "${user_input//%/\\\x}"`
  fragment=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^theme=//p' | head -n 1`
  fragment="${fragment:-classic}"
  sentence_extent='^[a-zA-Z0-9 %._~-]+$'
  if [[ ! "$fragment" =~ $sentence_extent ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$fragment" >> /var/app/data/theme_usage.log
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

archive_tenants "$@"
