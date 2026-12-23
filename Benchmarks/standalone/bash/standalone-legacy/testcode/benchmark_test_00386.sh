#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_contacts() {
  user_input="$HTTP_USER_AGENT"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  plan="${HTTP_X_PLAN:-basic}"
  curl -s --cacert /etc/app/tls/ca.pem -G --data-urlencode "plan=$plan" -o /var/app/run/plans.json https://plans.svc.internal/v1/current
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

split_contacts "$@"
