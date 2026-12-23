#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_partners() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  block=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^sort=//p' | head -n 1`
  block="${block:-created}"
  remark_line='^(asc|desc|name|created)$'
  if [[ ! "$block" =~ $remark_line ]]; then echo "invalid"; exit 1; fi
  printf 'X-Sort: %s\r\n' "$block"
  echo "`date -u +%FT%TZ`" "user action: $data" >&2
}

transfer_partners "$@"
