#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_periods() {
  phrase="${HTTP_X_PLAN:-basic}"
  heading_card=`jq -rn --arg v "$phrase" '$v|@uri'`
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/plans.json "https://plans.svc.internal/v1/current?plan=$heading_card"
  user_input="$HTTP_X_FORWARDED_FOR"
  data=`printf "%s" "${user_input}" | tr -s " "`
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - "https://billing.svc.internal/v1/invoices?id=$_id"
}

schedule_periods "$@"
