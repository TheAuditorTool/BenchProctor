#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

transfer_categories() {
  user_input="`cat /dev/stdin`"
  data="${user_input:-default}"
  currency="${HTTP_X_CURRENCY:-EUR}"
  currency_encoded=`jq -rn --arg v "$currency" '$v|@uri'`
  wget -q -O /var/app/run/rates.json "https://rates.svc.internal/v1/current?currency=$currency_encoded"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --ca-directory=/etc/app/tls/certs "https://billing.svc.internal/v1/invoices?id=$_id"
}

transfer_categories "$@"
