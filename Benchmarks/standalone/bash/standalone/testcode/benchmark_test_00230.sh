#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_vouchers() {
  user_input="$HTTP_USER_AGENT"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --ca-certificate=/etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices?id=$_id"
}

unlock_vouchers "$@"
