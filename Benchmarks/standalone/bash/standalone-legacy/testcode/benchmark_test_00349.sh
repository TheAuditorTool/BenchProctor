#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_leads() {
  currency="${HTTP_X_CURRENCY:-EUR}"
  currency_encoded=`jq -rn --arg v "$currency" '$v|@uri'`
  wget -q -O /var/app/run/rates.json "https://rates.svc.internal/v1/current?currency=$currency_encoded"
  user_input="$HTTP_ACCEPT"
  data=`printf "%s" "${user_input}" | tr -s " "`
  curl -s --cacert /etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

reopen_leads "$@"
