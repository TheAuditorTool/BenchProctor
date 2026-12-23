#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_suppliers() {
  currency="${HTTP_X_CURRENCY:-EUR}"
  currency_encoded=`jq -rn --arg v "$currency" '$v|@uri'`
  wget -q --ca-directory=/etc/app/tls/certs -O /var/app/run/rates.json "https://rates.svc.internal/v1/current?currency=$currency_encoded"
  user_input="$HTTP_COOKIE"
  data=""
  data+="${user_input}"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -verify_return_error -verify_hostname billing.svc.internal
}

show_suppliers "$@"
