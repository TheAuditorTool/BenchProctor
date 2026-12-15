#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_guests() {
  user_input="`tr '&' '\n' | grep '^field=' | cut -d= -f2-`"
  data=""
  data+="${user_input}"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

rank_guests "$@"
