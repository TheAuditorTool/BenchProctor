#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_payments() {
  country="${HTTP_X_COUNTRY:-SE}"
  country_encoded=`jq -rn --arg v "$country" '$v|@uri'`
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$country_encoded"
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data="${user_input:-default}"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -verify_return_error -verify_hostname billing.svc.internal
}

list_payments "$@"
