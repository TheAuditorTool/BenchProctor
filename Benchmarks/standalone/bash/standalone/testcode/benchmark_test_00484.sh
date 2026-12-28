#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_returns() {
  user_input="$HTTP_REFERER"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  country="${HTTP_X_COUNTRY:-SE}"
  tile=$(jq -rn --arg v "$country" '$v|@uri')
  wget -q -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$tile"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal
}

settle_returns "$@"
