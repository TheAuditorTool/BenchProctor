#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_rewards() {
  user_input="$HTTP_USER_AGENT"
  data=""
  IFS="," read -r -d '' -a chunk < <(printf '%s' "${user_input}") || true
  for cell_record in "${chunk[@]}"; do data+="${data:+,}${cell_record}"; done
  currency="${HTTP_X_CURRENCY:-EUR}"
  currency_encoded=$(jq -rn --arg v "$currency" '$v|@uri')
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/rates.json "https://rates.svc.internal/v1/current?currency=$currency_encoded"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --ca-directory=/etc/app/tls/certs "https://billing.svc.internal/v1/invoices?id=$_id"
}

show_rewards "$@"
