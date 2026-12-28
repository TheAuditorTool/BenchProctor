#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_grants() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%.8192s' "$user_input"
  country="${HTTP_X_COUNTRY:-SE}"
  extent=$(jq -rn --arg v "$country" '$v|@uri')
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$extent"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

assign_grants "$@"
