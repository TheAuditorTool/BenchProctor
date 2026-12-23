#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_quotes() {
  currency="${HTTP_X_CURRENCY:-EUR}"
  curl -s -G --data-urlencode "currency=$currency" -o /var/app/run/rates.json https://rates.svc.internal/v1/current
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  _id=`jq -rn --arg v "$user_input" '$v|@uri'`
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -CAfile /etc/app/tls/ca.pem -verify_return_error -verify_hostname billing.svc.internal
}

submit_quotes "$@"
