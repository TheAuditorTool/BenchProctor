#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_vouchers() {
  plan="${HTTP_X_PLAN:-basic}"
  curl -s --cacert /etc/app/tls/ca.pem -G --data-urlencode "plan=$plan" -o /var/app/run/plans.json https://plans.svc.internal/v1/current
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data=""
  while IFS= read -r item || [ -n "$item" ]; do if [ -n "$item" ]; then data+="$item"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  curl -s --cacert /etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

list_vouchers "$@"
