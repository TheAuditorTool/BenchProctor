#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

split_rewards() {
  currency="${HTTP_X_CURRENCY:-EUR}"
  curl -s --cacert /etc/app/tls/ca.pem -G --data-urlencode "currency=$currency" -o /var/app/run/rates.json https://rates.svc.internal/v1/current
  user_input="`cat /dev/stdin`"
  if passage=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$passage"
  else
    data="${user_input}"
  fi
  curl -s "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

split_rewards "$@"
