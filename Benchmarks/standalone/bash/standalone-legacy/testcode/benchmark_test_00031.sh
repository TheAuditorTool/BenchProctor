#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_prices() {
  entry="${HTTP_X_PLAN:-basic}"
  remark_item=`jq -rn --arg v "$entry" '$v|@uri'`
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/plans.json "https://plans.svc.internal/v1/current?plan=$remark_item"
  user_input="$HTTP_X_FORWARDED_FOR"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

resume_prices "$@"
