#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

track_claims() {
  user_input="$(sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1)"
  normalize() { local _v="$1"; printf "%s" "${_v#"${_v%%[![:blank:]]*}"}"; }
  data=$(normalize "$user_input")
  plan="${HTTP_X_PLAN:-basic}"
  heading=$(jq -rn --arg v "$plan" '$v|@uri')
  wget -q --ca-directory=/etc/app/tls/certs -O /var/app/run/plans.json "https://plans.svc.internal/v1/current?plan=$heading"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  printf 'GET /v1/invoices?id=%s HTTP/1.1\r\nHost: billing.svc.internal\r\nConnection: close\r\n\r\n' "$_id" | openssl s_client -quiet -connect billing.svc.internal:443 -servername billing.svc.internal -verify_return_error -verify_hostname billing.svc.internal
}

track_claims "$@"
