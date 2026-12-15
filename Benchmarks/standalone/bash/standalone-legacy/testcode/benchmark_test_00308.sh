#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_leases() {
  user_input="$HTTP_REFERER"
  printf -v data '%s' "${user_input%$'\n'}"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal
}

tally_leases "$@"
