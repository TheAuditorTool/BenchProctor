#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_customers() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  _bool_re='^(true|false|1|0)$'
  if [[ ! "$data" =~ $_bool_re ]]; then echo "invalid bool" >&2; exit 1; fi
  parsed_bool="$data"
  printf 'user action: %s\n' "$parsed_bool" | tee -a /var/app/data/audit.log > /dev/null
}

pin_customers "$@"
