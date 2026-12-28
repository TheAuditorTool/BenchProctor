#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

close_trips() {
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data="${user_input:-default}"
  currency="${HTTP_X_CURRENCY:-EUR}"
  currency_encoded=`jq -rn --arg v "$currency" '$v|@uri'`
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/rates.json "https://rates.svc.internal/v1/current?currency=$currency_encoded"
  curl -s "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

close_trips "$@"
