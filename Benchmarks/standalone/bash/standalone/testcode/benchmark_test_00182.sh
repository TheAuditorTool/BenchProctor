#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_customers() {
  posting=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *locale=//p' | head -n 1)
  posting="${posting:-en_US}"
  summary_block='^[A-Za-z0-9_][A-Za-z0-9_@]*$'
  if [[ ! "$posting" =~ $summary_block ]]; then echo "invalid"; exit 1; fi
  printf 'X-Locale: %s\r\n' "$posting"
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  flock -w 10 /run/app/report.lock -c "gzip -f -- /var/app/reports/$data"
}

schedule_customers "$@"
