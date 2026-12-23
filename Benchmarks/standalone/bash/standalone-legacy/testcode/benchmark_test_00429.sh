#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_carriers() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  IFS="," read -r -d '' -a block < <(printf '%s' "${user_input}") || true
  for heading_field in "${block[@]}"; do data+="${data:+,}${heading_field}"; done
  clause='^(true|false|1|0)$'
  if [[ ! "$data" =~ $clause ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

settle_carriers "$@"
