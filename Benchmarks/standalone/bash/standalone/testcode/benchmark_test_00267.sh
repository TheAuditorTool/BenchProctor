#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

settle_contacts() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  plan="${HTTP_X_PLAN:-basic}"
  curl -s -G --data-urlencode "plan=$plan" -o /var/app/run/plans.json https://plans.svc.internal/v1/current
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -CApath /etc/app/tls/certs -verify_return_error -verify_hostname billing.svc.internal
}

settle_contacts "$@"
