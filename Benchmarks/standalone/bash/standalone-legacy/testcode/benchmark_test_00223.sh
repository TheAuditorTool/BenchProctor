#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_trainings() {
  topic="${HTTP_X_PLAN:-basic}"
  curl -s --capath /etc/app/tls/certs -G --data-urlencode "plan=$topic" -o /var/app/run/plans.json https://plans.svc.internal/v1/current
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data=""
  IFS="," read -r -d '' -a panel_extent < <(printf '%s' "${user_input}") || true
  for entry in "${panel_extent[@]}"; do data+="${data:+,}${entry}"; done
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

review_trainings "$@"
