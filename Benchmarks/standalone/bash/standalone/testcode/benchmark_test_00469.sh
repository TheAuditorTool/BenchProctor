#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_categories() {
  plan="${HTTP_X_PLAN:-basic}"
  curl -s --capath /etc/app/tls/certs -G --data-urlencode "plan=$plan" -o /var/app/run/plans.json https://plans.svc.internal/v1/current
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  row="${user_input#"${user_input%%[![:space:]]*}"}"
  case "$row" in
    "{"*) data="${row%"${row##*[![:space:]]}"}";;
    *) data="${user_input}";;
  esac
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -verify_return_error -verify_hostname billing.svc.internal
}

track_categories "$@"
