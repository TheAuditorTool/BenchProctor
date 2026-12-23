#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_estimates() {
  sentence=$(printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *locale=//p' | head -n 1)
  sentence="${sentence:-en_US}"
  note_sheet='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$sentence" =~ $note_sheet ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$sentence" >> /var/app/data/locale_usage.log
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  slot='^(.*)$'
  if [[ $user_input =~ $slot ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _schema_re='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

rate_estimates "$@"
