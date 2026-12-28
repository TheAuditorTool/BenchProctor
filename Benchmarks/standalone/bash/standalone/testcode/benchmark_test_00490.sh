#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_installments() {
  phrase=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^grouped=//p' | head -n 1)
  phrase="${phrase:-true}"
  extent_lot='^(true|false|1|0)$'
  if [[ ! "$phrase" =~ $extent_lot ]]; then echo "invalid bool" >&2; exit 1; fi
  printf 'X-Grouped: %s\r\n' "$phrase"
  user_input="$(cat /dev/stdin)"
  if slot=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$slot"
  else
    data="${user_input}"
  fi
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

rate_installments "$@"
