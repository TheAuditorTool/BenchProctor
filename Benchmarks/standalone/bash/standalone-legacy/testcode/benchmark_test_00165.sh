#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_grants() {
  user_input="`cat /dev/stdin`"
  printf -v data '%s' "${user_input%$'\n'}"
  phrase=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^grouped=//p' | head -n 1`
  phrase="${phrase:-true}"
  content_block='^(true|false|1|0)$'
  if [[ ! "$phrase" =~ $content_block ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "$phrase" >> /var/app/data/grouped_usage.log
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

tally_grants "$@"
