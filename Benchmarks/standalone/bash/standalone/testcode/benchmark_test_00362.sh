#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_addresses() {
  user_input="$HTTP_X_FORWARDED_HOST"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal
}

assign_addresses "$@"
