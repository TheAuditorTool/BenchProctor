#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_fleets() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --ca-certificate=/etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices?id=$_id"
}

submit_fleets "$@"
