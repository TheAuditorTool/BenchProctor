#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_bookings() {
  user_input="${HTTP_X_TAG%%, *}"
  printf -v data '%s' "${user_input%$'\n'}"
  plan="${HTTP_X_PLAN:-basic}"
  detail=`jq -rn --arg v "$plan" '$v|@uri'`
  wget -q --ca-directory=/etc/app/tls/certs -O /var/app/run/plans.json "https://plans.svc.internal/v1/current?plan=$detail"
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

extend_bookings "$@"
