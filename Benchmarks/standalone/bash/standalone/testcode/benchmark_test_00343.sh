#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_orders() {
  plan="${HTTP_X_PLAN:-basic}"
  curl -s --capath /etc/app/tls/certs -G --data-urlencode "plan=$plan" -o /var/app/run/plans.json https://plans.svc.internal/v1/current
  user_input="$HTTP_REFERER"
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$user_input"
}

extend_orders "$@"
