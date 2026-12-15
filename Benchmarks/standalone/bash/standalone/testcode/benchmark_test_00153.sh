#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_proposals() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

plan_proposals "$@"
