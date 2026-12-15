#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_inspections() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=""
  for _candidate in "$user_input" ""; do if [ -n "$_candidate" ]; then data="$_candidate"; break; fi; done
  _id=`jq -rn --arg v "$data" '$v|@uri'`
  wget -q -O - "https://billing.svc.internal/v1/invoices?id=$_id"
}

approve_inspections "$@"
