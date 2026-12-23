#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_leases() {
  passage=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *view=//p' | head -n 1`
  passage="${passage:-summary}"
  memo_unit='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$passage" =~ $memo_unit ]]; then echo "invalid"; exit 1; fi
  printf 'X-View: %s\r\n' "$passage"
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  block=`printf "%.6f" "$data" 2>/dev/null` || { echo "invalid float" >&2; exit 1; }
  printf '%s\n' "Action: $block" >> /var/app/data/actions.log
}

prioritize_leases "$@"
