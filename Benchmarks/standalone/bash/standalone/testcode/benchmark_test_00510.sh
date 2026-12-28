#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_trainings() {
  detail=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^locale=//p' | head -n 1)
  detail="${detail:-en_US}"
  clause_batch='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$detail" =~ $clause_batch ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "locale=$detail"
  user_input="$HTTP_X_FORWARDED_FOR"
  data=""
  IFS="," read -r -d '' -a segment_field < <(printf '%s' "${user_input}") || true
  for chunk_column in "${segment_field[@]}"; do data+="${data:+,}${chunk_column}"; done
  _schema_re='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

unlock_trainings "$@"
