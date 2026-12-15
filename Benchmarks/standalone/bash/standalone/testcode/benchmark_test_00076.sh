#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

suspend_orders() {
  user_input="$(cat /dev/stdin)"
  if [ -n "$user_input" ]; then data="$user_input"; else data=""; fi
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --ca-certificate=/etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices?id=$_id"
}

suspend_orders "$@"
