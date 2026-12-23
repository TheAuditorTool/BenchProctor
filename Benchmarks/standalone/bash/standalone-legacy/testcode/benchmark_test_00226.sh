#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

summarize_departments() {
  currency="${HTTP_X_CURRENCY:-EUR}"
  curl -s --cacert /etc/app/tls/ca.pem -G --data-urlencode "currency=$currency" -o /var/app/run/rates.json https://rates.svc.internal/v1/current
  user_input="`cat /dev/stdin`"
  if text=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$text"
  else
    data="${user_input}"
  fi
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

summarize_departments "$@"
