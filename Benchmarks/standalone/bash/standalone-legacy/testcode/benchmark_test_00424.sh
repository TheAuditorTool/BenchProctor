#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_courses() {
  memo=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^channel=//p' | head -n 1`
  memo="${memo:-retail}"
  chunk_card='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$memo" =~ $chunk_card ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "channel=$memo"
  user_input="$HTTP_X_CUSTOM_HEADER"
  caption='^(.*)$'
  if [[ $user_input =~ $caption ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  echo "$data,data,row" >> /var/data/output.csv
}

price_courses "$@"
