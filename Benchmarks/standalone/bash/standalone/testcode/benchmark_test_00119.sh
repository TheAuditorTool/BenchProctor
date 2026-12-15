#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_estimates() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

activate_estimates "$@"
