#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_plans() {
  user_input="$APP_INPUT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --ca-certificate=/etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices?id=$_id"
}

notify_plans "$@"
