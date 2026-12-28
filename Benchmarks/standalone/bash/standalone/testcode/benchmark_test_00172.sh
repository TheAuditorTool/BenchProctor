#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_tickets() {
  plan="${HTTP_X_PLAN:-basic}"
  plan_encoded=$(jq -rn --arg v "$plan" '$v|@uri')
  wget -q --ca-directory=/etc/app/tls/certs -O /var/app/run/plans.json "https://plans.svc.internal/v1/current?plan=$plan_encoded"
  user_input="$HTTP_X_CUSTOM_HEADER"
  data="${user_input:0:1048576}"
  curl -s "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

rate_tickets "$@"
