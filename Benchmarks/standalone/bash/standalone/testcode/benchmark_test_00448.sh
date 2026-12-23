#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_itineraries() {
  user_input="$HTTP_COOKIE"
  data="${user_input:-default}"
  currency="${HTTP_X_CURRENCY:-EUR}"
  currency_encoded=$(jq -rn --arg v "$currency" '$v|@uri')
  wget -q -O /var/app/run/rates.json "https://rates.svc.internal/v1/current?currency=$currency_encoded"
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

assign_itineraries "$@"
