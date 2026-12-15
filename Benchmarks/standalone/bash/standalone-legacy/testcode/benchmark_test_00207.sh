#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

cancel_benefits() {
  user_input="`cat /dev/stdin`"
  printf -v data '%.8192s' "$user_input"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

cancel_benefits "$@"
