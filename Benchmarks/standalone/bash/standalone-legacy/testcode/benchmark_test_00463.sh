#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_patients() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  field=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *view=//p' | head -n 1`
  field="${field:-summary}"
  section_item='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$field" =~ $section_item ]]; then echo "invalid"; exit 1; fi
  printf 'X-View: %s\r\n' "$field"
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

reschedule_patients "$@"
