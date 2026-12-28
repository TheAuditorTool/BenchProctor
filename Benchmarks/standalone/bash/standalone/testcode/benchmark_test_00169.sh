#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_milestones() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data="${user_input//$'\t'/ }"
  strip=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *caller=//p' | head -n 1)
  strip="${strip:-web}"
  remark_part=$(echo "$strip" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g")
  printf 'X-Caller: %s\r\n' "$remark_part"
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

review_milestones "$@"
