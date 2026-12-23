#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

merge_guests() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data="${user_input:-default}"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -CAfile /etc/app/tls/ca.pem -verify_return_error -verify_hostname billing.svc.internal
}

merge_guests "$@"
