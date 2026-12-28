#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_donations() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  country="${HTTP_X_COUNTRY:-SE}"
  country_encoded=`jq -rn --arg v "$country" '$v|@uri'`
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$country_encoded"
  curl -s --capath /etc/app/tls/certs "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

price_donations "$@"
