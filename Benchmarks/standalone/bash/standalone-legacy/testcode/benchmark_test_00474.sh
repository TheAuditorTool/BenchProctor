#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_leases() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  data+="${user_input}"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

publish_leases "$@"
