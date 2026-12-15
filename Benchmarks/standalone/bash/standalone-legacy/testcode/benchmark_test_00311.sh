#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_badges() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --ca-certificate=/etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices?id=$_id"
}

reserve_badges "$@"
