#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_milestones() {
  user_input="$HTTP_HOST"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -CApath /etc/app/tls/certs -verify_return_error -verify_hostname billing.svc.internal
}

price_milestones "$@"
