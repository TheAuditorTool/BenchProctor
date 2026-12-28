#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_payments() {
  country="${HTTP_X_COUNTRY:-SE}"
  country_encoded=`jq -rn --arg v "$country" '$v|@uri'`
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$country_encoded"
  user_input="$HTTP_ACCEPT"
  phrase='^(.*)$'
  if [[ $user_input =~ $phrase ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

transfer_payments "$@"
