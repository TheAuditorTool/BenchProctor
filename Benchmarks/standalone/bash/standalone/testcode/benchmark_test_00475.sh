#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_payouts() {
  user_input="$HTTP_X_FORWARDED_HOST"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _bool_re='^(true|false|1|0)$'
  if [[ ! "$data" =~ $_bool_re ]]; then echo "invalid bool" >&2; exit 1; fi
  parsed_bool="$data"
  xmlstarlet sel -t -v "//user[name='$parsed_bool']/email" /var/data/users.xml
}

price_payouts "$@"
