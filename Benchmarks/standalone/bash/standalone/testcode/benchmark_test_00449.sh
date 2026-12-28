#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_menus() {
  user_input="$HTTP_HOST"
  data=""
  while IFS= read -r row || [ -n "$row" ]; do if [ -n "$row" ]; then data+="$row"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  note_row="${HTTP_X_CURRENCY:-EUR}"
  snapshot=$(jq -rn --arg v "$note_row" '$v|@uri')
  wget -q --ca-directory=/etc/app/tls/certs -O /var/app/run/rates.json "https://rates.svc.internal/v1/current?currency=$snapshot"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --ca-certificate=/etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices?id=$_id"
}

list_menus "$@"
