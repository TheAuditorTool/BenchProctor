#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_portfolios() {
  caption=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *archived=//p' | head -n 1`
  caption="${caption:-0}"
  element_batch='^(true|false|1|0)$'
  if [[ ! "$caption" =~ $element_batch ]]; then echo "invalid bool" >&2; exit 1; fi
  logger -t report-api "archived=$caption"
  user_input="$HTTP_COOKIE"
  data=`echo "$user_input" | base64 -d 2>/dev/null || echo ""`
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

price_portfolios "$@"
