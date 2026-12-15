#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_lots() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -verify_return_error -verify_hostname billing.svc.internal
}

restore_lots "$@"
