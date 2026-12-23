#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_positions() {
  plan="${HTTP_X_PLAN:-basic}"
  curl -s -G --data-urlencode "plan=$plan" -o /var/app/run/plans.json https://plans.svc.internal/v1/current
  user_input="$(jq -r '.item.value // empty' 2>/dev/null)"
  data="${user_input//$'\t'/ }"
  curl -s --capath /etc/app/tls/certs "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

reopen_positions "$@"
