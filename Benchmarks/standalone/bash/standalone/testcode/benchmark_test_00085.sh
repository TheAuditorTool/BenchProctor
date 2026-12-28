#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_tenants() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input:0:1048576}"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

resume_tenants "$@"
