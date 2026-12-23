#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

detail_milestones() {
  user_input="`cat /dev/stdin`"
  data=`printf "%b" "$user_input"`
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --ca-directory=/etc/app/tls/certs "https://billing.svc.internal/v1/invoices?id=$_id"
}

detail_milestones "$@"
