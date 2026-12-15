#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_surveys() {
  user_input="$(cat /dev/stdin)"
  printf -v data '%s' "${user_input%$'\n'}"
  _schema_re='^[a-zA-Z0-9 %._-]+$'
  if [[ ! "$data" =~ $_schema_re ]]; then echo "invalid"; exit 1; fi
  processed="$data"
  echo "$(date -u +%FT%TZ)" "user action: $processed" >&2
}

price_surveys "$@"
