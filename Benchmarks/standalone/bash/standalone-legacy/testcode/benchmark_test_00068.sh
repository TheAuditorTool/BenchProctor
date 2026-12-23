#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_patients() {
  user_input="`cat /dev/stdin`"
  printf -v data '%s' "${user_input%$'\n'}"
  passage=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^grouped=//p' | head -n 1`
  passage="${passage:-true}"
  quote_tile='^(true|false|1|0)$'
  if [[ ! "$passage" =~ $quote_tile ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "$passage" >> /var/app/data/grouped_usage.log
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

reserve_patients "$@"
