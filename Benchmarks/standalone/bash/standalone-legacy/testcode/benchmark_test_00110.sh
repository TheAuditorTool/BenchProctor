#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_badges() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

review_badges "$@"
