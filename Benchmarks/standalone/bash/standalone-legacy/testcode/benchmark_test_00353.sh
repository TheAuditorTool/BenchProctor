#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_carriers() {
  text="${HTTP_X_COUNTRY:-SE}"
  fragment_card=`jq -rn --arg v "$text" '$v|@uri'`
  wget -q --ca-directory=/etc/app/tls/certs -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$fragment_card"
  user_input="$HTTP_REFERER"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -CApath /etc/app/tls/certs -verify_return_error -verify_hostname billing.svc.internal
}

pin_carriers "$@"
