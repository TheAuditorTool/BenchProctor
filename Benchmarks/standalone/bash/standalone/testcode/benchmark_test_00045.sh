#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_workorders() {
  currency="${HTTP_X_CURRENCY:-EUR}"
  curl -s --capath /etc/app/tls/certs -G --data-urlencode "currency=$currency" -o /var/app/run/rates.json https://rates.svc.internal/v1/current
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  printf -v data '%.8192s' "$user_input"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -verify_return_error -verify_hostname billing.svc.internal
}

reschedule_workorders "$@"
