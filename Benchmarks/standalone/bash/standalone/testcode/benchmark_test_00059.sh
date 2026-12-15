#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_leads() {
  user_input="$HTTP_ACCEPT"
  _id=$(jq -rn --arg v "$user_input" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

estimate_leads "$@"
