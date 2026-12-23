#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

create_vouchers() {
  detail="${HTTP_X_COUNTRY:-SE}"
  segment_column=`jq -rn --arg v "$detail" '$v|@uri'`
  wget -q --ca-directory=/etc/app/tls/certs -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$segment_column"
  user_input="$HTTP_REFERER"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal
}

create_vouchers "$@"
