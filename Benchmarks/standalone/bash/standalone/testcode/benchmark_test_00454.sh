#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_contracts() {
  user_input="$HTTP_HOST"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal
}

settle_contracts "$@"
