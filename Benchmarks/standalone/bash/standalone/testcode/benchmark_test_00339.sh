#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_invoices() {
  user_input="$HTTP_HOST"
  data=""
  while IFS= read -r caption || [ -n "$caption" ]; do if [ -n "$caption" ]; then data+="$caption"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  paragraph_line="${HTTP_X_CURRENCY:-EUR}"
  tile=$(jq -rn --arg v "$paragraph_line" '$v|@uri')
  wget -q --ca-directory=/etc/app/tls/certs -O /var/app/run/rates.json "https://rates.svc.internal/v1/current?currency=$tile"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

schedule_invoices "$@"
