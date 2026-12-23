#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_tasks() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - --ca-certificate=/etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices?id=$_id"
}

schedule_tasks "$@"
