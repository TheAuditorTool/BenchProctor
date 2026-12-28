#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_departments() {
  user_input="$HTTP_COOKIE"
  printf -v data '%s' "${user_input%$'\n'}"
  country="${HTTP_X_COUNTRY:-SE}"
  curl -s -G --data-urlencode "country=$country" -o /var/app/run/geo.json https://geo.svc.internal/v1/current
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

prioritize_departments "$@"
