#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_listings() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  plan="${HTTP_X_PLAN:-basic}"
  summary=`jq -rn --arg v "$plan" '$v|@uri'`
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/plans.json "https://plans.svc.internal/v1/current?plan=$summary"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --ca-certificate=/etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices?id=$_id"
}

suspend_listings "$@"
