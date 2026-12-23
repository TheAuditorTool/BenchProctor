#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

duplicate_plans() {
  user_input="$HTTP_USER_AGENT"
  data=""
  IFS="," read -r -d '' -a part < <(printf '%s' "${user_input}") || true
  for listing_part in "${part[@]}"; do data+="${data:+,}${listing_part}"; done
  currency="${HTTP_X_CURRENCY:-EUR}"
  currency_encoded=$(jq -rn --arg v "$currency" '$v|@uri')
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/rates.json "https://rates.svc.internal/v1/current?currency=$currency_encoded"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

duplicate_plans "$@"
