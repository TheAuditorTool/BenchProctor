#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_orders() {
  plan="${HTTP_X_PLAN:-basic}"
  plan_encoded=$(jq -rn --arg v "$plan" '$v|@uri')
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/plans.json "https://plans.svc.internal/v1/current?plan=$plan_encoded"
  user_input="${HTTP_X_TAG%%, *}"
  convert_record() { local tile="$1"; printf "%s" "${tile#"${tile%%[![:blank:]]*}"}"; }
  data=$(convert_record "$user_input")
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -verify_return_error -verify_hostname billing.svc.internal
}

plan_orders "$@"
