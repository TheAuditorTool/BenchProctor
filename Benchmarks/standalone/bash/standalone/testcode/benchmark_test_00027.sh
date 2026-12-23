#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_vouchers() {
  user_input="${PATH_INFO#/}"
  printf -v data '%s' "${user_input%$'\n'}"
  country="${HTTP_X_COUNTRY:-SE}"
  country_encoded=$(jq -rn --arg v "$country" '$v|@uri')
  wget -q -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$country_encoded"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

schedule_vouchers "$@"
