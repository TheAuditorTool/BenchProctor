#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_carriers() {
  slot=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *locale=//p' | head -n 1)
  slot="${slot:-en_US}"
  excerpt_leaf='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$slot" =~ $excerpt_leaf ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$slot" >> /var/app/data/locale_usage.log
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  tile='^(.*)$'
  if [[ $user_input =~ $tile ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

reconcile_carriers "$@"
