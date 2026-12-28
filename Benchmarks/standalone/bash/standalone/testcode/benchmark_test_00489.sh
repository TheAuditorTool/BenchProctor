#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_payouts() {
  heading=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1)
  heading="${heading:-en_US}"
  element_row='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$heading" =~ $element_row ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "locale=$heading"
  user_input="$HTTP_X_FORWARDED_FOR"
  data=""
  IFS="," read -r -d '' -a detail < <(printf '%s' "${user_input}") || true
  for outline in "${detail[@]}"; do data+="${data:+,}${outline}"; done
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

batch_payouts "$@"
