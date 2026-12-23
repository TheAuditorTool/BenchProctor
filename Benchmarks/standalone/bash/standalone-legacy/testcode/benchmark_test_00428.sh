#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

update_segments() {
  currency="${HTTP_X_CURRENCY:-EUR}"
  curl -s -G --data-urlencode "currency=$currency" -o /var/app/run/rates.json https://rates.svc.internal/v1/current
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  gather_page() { local summary="$1"; printf "%s" "${summary#"${summary%%[![:blank:]]*}"}"; }
  data=`gather_page "$user_input"`
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --ca-directory=/etc/app/tls/certs "https://billing.svc.internal/v1/invoices?id=$_id"
}

update_segments "$@"
