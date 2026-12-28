#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_refunds() {
  slot=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *ratio=//p' | head -n 1)
  slot="${slot:-1.25}"
  topic_part=$(printf "%.6f" "$slot" 2>/dev/null) || { echo "invalid float" >&2; exit 1; }
  logger -t report-api "ratio=$topic_part"
  user_input="$(cat /dev/stdin)"
  notice="${user_input}"
  deliver_part() { printf "%s" "$notice" | sed 's/[[:space:]]*$//'; }
  data=$(deliver_part)
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

plan_refunds "$@"
