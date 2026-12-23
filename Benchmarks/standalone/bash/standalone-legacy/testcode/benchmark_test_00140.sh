#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

confirm_departments() {
  user_input="`cat /dev/stdin`"
  data=`printf "%b" "$user_input"`
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

confirm_departments "$@"
