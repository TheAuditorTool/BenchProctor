#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_memberships() {
  country="${HTTP_X_COUNTRY:-SE}"
  country_encoded=$(jq -rn --arg v "$country" '$v|@uri')
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$country_encoded"
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=""
  while IFS= read -r heading || [ -n "$heading" ]; do if [ -n "$heading" ]; then data+="$heading"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

price_memberships "$@"
