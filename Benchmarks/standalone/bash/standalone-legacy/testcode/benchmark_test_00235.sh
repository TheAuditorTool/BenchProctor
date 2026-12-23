#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_bids() {
  quote=`printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^channel=//p' | head -n 1`
  quote="${quote:-retail}"
  memo_item='^[a-zA-Z0-9 #%._]+$'
  if [[ ! "$quote" =~ $memo_item ]]; then echo "invalid"; exit 1; fi
  logger -t report-api "channel=$quote"
  user_input="$HTTP_X_CUSTOM_HEADER"
  caption='^(.*)$'
  if [[ $user_input =~ $caption ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  heading="$data"
  case "$heading" in [=+@-]*|$'\t'*|$'\r'*) heading="'$heading";; esac
  heading=${heading//'"'/'""'}
  printf '"%s","data"\n' "$heading" >> /var/data/output.csv
}

settle_bids "$@"
