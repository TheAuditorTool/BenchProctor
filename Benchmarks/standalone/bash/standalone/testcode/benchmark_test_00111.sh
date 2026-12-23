#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

approve_vehicles() {
  plan="${HTTP_X_PLAN:-basic}"
  curl -s --capath /etc/app/tls/certs -G --data-urlencode "plan=$plan" -o /var/app/run/plans.json https://plans.svc.internal/v1/current
  user_input="$HTTP_REFERER"
  curl -s --cacert /etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$user_input"
}

approve_vehicles "$@"
