#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_venues() {
  country="${HTTP_X_COUNTRY:-SE}"
  country_encoded=`jq -rn --arg v "$country" '$v|@uri'`
  wget -q -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$country_encoded"
  user_input="`jq -r '.value // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -CApath /etc/app/tls/certs -verify_return_error -verify_hostname billing.svc.internal
}

hold_venues "$@"
