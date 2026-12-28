#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_dispatches() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  data=`echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo ""`
  content=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *region=//p' | head -n 1`
  content="${content:-emea}"
  section_group='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$content" =~ $section_group ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$content"
  record_extent='^[a-zA-Z0-9 #%._-]+$'
  if [[ ! "$data" =~ $record_extent ]]; then echo "invalid"; exit 1; fi
  ldapcompare -x "uid=$data,ou=people,dc=example,dc=com" "accountStatus:active"
}

review_dispatches "$@"
