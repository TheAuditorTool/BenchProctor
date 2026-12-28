#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_refunds() {
  remark=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *view=//p' | head -n 1)
  remark="${remark:-summary}"
  block_sheet='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$remark" =~ $block_sheet ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "view=$remark"
  user_input="$QUERY_STRING"
  panel_field='^(.*)$'
  if [[ $user_input =~ $panel_field ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

rank_refunds "$@"
