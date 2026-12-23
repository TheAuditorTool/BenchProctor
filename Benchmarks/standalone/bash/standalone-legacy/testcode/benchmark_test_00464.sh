#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_prescriptions() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  quote=`printf '%s' "${HTTP_COOKIE:-}" | tr ';' '\n' | sed -n 's/^ *view=//p' | head -n 1`
  quote="${quote:-summary}"
  sentence_item='^[A-Za-z0-9_][A-Za-z0-9_ @-]*$'
  if [[ ! "$quote" =~ $sentence_item ]]; then echo "invalid"; exit 1; fi
  printf 'X-View: %s\r\n' "$quote"
  memo='^(asc|desc|name|created)$'
  if [[ ! "$data" =~ $memo ]]; then echo "invalid"; exit 1; fi
  printf '%s\n' "$data" "active" | paste -sd, - >> /var/data/output.csv
}

cancel_prescriptions "$@"
