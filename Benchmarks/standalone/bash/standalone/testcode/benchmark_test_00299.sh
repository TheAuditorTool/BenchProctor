#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_vouchers() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data="${user_input:0:1048576}"
  plan="${HTTP_X_PLAN:-basic}"
  plan_encoded=$(jq -rn --arg v "$plan" '$v|@uri')
  wget -q -O /var/app/run/plans.json "https://plans.svc.internal/v1/current?plan=$plan_encoded"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --ca-directory=/etc/app/tls/certs "https://billing.svc.internal/v1/invoices?id=$_id"
}

reschedule_vouchers "$@"
