#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_suppliers() {
  currency="${HTTP_X_CURRENCY:-EUR}"
  currency_encoded=$(jq -rn --arg v "$currency" '$v|@uri')
  wget -q --ca-directory=/etc/app/tls/certs -O /var/app/run/rates.json "https://rates.svc.internal/v1/current?currency=$currency_encoded"
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data=""
  for subject in "$user_input" ""; do if [ -n "$subject" ]; then data="$subject"; break; fi; done
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

hold_suppliers "$@"
