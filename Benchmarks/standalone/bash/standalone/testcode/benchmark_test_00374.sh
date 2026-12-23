#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

restore_seasons() {
  country="${HTTP_X_COUNTRY:-SE}"
  country_encoded=$(jq -rn --arg v "$country" '$v|@uri')
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$country_encoded"
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=""
  while IFS= read -r part || [ -n "$part" ]; do if [ -n "$part" ]; then data+="$part"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  curl -s "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

restore_seasons "$@"
