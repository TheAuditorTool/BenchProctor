#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_trainings() {
  remark=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1`
  remark="${remark:-en_US}"
  memo_stack='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$remark" =~ $memo_stack ]]; then echo "invalid"; exit 1; fi
  printf 'X-Locale: %s\r\n' "$remark"
  user_input="$HTTP_USER_AGENT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  subject_leaf='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $subject_leaf ]]; then echo "invalid"; exit 1; fi
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

create_trainings "$@"
