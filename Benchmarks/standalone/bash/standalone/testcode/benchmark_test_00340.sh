#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

assign_refunds() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input//$'\t'/ }"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - "https://billing.svc.internal/v1/invoices?id=$_id"
}

assign_refunds "$@"
