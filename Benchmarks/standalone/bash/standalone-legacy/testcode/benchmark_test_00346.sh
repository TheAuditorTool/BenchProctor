#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_deposits() {
  user_input="$HTTP_X_FORWARDED_HOST"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

reschedule_deposits "$@"
