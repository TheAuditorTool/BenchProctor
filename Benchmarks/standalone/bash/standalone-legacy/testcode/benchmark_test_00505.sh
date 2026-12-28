#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reconcile_ratings() {
  user_input="$APP_INPUT"
  entry='^(.*)$'
  if [[ $user_input =~ $entry ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  currency="${HTTP_X_CURRENCY:-EUR}"
  currency_encoded=`jq -rn --arg v "$currency" '$v|@uri'`
  wget -q --ca-directory=/etc/app/tls/certs -O /var/app/run/rates.json "https://rates.svc.internal/v1/current?currency=$currency_encoded"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --ca-certificate=/etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices?id=$_id"
}

reconcile_ratings "$@"
