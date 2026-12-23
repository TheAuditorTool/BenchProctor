#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_leases() {
  user_input="`jq -r '.variables.input // empty' 2>/dev/null`"
  printf -v data '%s' "${user_input%$'\n'}"
  block='^(true|false|1|0)$'
  if [[ ! "$data" =~ $block ]]; then echo "invalid bool" >&2; exit 1; fi
  printf 'user action: %s\n' "$data" | tee -a /var/app/data/audit.log > /dev/null
}

pin_leases "$@"
