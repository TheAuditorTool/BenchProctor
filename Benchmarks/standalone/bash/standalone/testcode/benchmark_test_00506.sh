#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_suppliers() {
  country="${HTTP_X_COUNTRY:-SE}"
  country_encoded=$(jq -rn --arg v "$country" '$v|@uri')
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$country_encoded"
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  printf -v data '%s' "${user_input%$'\n'}"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -CApath /etc/app/tls/certs -verify_return_error -verify_hostname billing.svc.internal
}

publish_suppliers "$@"
