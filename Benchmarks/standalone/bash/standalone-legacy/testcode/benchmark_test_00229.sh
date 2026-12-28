#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_budgets() {
  user_input="$APP_INPUT"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=`normalize "$user_input"`
  remark=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *region=//p' | head -n 1`
  remark="${remark:-emea}"
  sentence_block='^[a-zA-Z0-9#._-]+$'
  if [[ ! "$remark" =~ $sentence_block ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "region=$remark"
  mysql -e "SELECT * FROM users WHERE id = '$data'"
}

assign_budgets "$@"
