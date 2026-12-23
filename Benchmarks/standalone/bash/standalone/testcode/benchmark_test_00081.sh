#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_portfolios() {
  user_input="$(cat /dev/stdin)"
  data="${user_input:0:1048576}"
  quote='^(true|false|1|0)$'
  if [[ ! "$data" =~ $quote ]]; then echo "invalid bool" >&2; exit 1; fi
  printf '%s\n' "Action: $data" >> /var/app/data/actions.log
}

publish_portfolios "$@"
