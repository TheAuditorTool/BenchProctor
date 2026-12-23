#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pause_registrations() {
  user_input="$HTTP_X_FORWARDED_FOR"
  printf -v data '%.8192s' "$user_input"
  currency="${HTTP_X_CURRENCY:-EUR}"
  curl -s --capath /etc/app/tls/certs -G --data-urlencode "currency=$currency" -o /var/app/run/rates.json https://rates.svc.internal/v1/current
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

pause_registrations "$@"
