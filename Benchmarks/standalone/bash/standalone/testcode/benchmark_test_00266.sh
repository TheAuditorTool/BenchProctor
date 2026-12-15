#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_promotions() {
  user_input="$HTTP_ACCEPT"
  data=""
  data+="${user_input}"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

pin_promotions "$@"
