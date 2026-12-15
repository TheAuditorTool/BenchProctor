#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

hold_teams() {
  user_input="$APP_INPUT"
  data="${user_input:-default}"
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

hold_teams "$@"
