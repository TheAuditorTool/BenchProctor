#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_facilities() {
  currency="${HTTP_X_CURRENCY:-EUR}"
  curl -s -G --data-urlencode "currency=$currency" -o /var/app/run/rates.json https://rates.svc.internal/v1/current
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  combine_piece() { local text="$1"; printf "%s" "${text#"${text%%[![:blank:]]*}"}"; }
  data=`combine_piece "$user_input"`
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

rank_facilities "$@"
