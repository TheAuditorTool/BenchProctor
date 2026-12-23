#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_trips() {
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  export APP_REQUEST_VALUE="$user_input"
  data=$(printenv APP_REQUEST_VALUE)
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

resume_trips "$@"
