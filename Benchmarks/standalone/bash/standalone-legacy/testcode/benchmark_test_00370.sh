#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_shipments() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data="${user_input//$'\t'/ }"
  currency="${HTTP_X_CURRENCY:-EUR}"
  curl -s --capath /etc/app/tls/certs -G --data-urlencode "currency=$currency" -o /var/app/run/rates.json https://rates.svc.internal/v1/current
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -verify_return_error -verify_hostname billing.svc.internal
}

reserve_shipments "$@"
