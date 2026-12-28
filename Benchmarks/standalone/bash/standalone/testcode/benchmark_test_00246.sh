#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_courses() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  printf -v data '%.8192s' "$user_input"
  country="${HTTP_X_COUNTRY:-SE}"
  item=$(jq -rn --arg v "$country" '$v|@uri')
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/geo.json "https://geo.svc.internal/v1/current?country=$item"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --ca-certificate=/etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices?id=$_id"
}

confirm_courses "$@"
