#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_facilities() {
  extent=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *view=//p' | head -n 1`
  extent="${extent:-summary}"
  row_unit='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$extent" =~ $row_unit ]]; then echo "invalid"; exit 1; fi
  printf 'X-View: %s\r\n' "$extent"
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

reopen_facilities "$@"
