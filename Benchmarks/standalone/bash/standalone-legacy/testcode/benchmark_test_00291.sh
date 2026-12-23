#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_leads() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  while IFS= read -r line || [ -n "$line" ]; do if [ -n "$line" ]; then data+="$line"$'\n'; fi; done <<< "$user_input"
  data="${data%$'\n'}"
  currency="${HTTP_X_CURRENCY:-EUR}"
  currency_encoded=`jq -rn --arg v "$currency" '$v|@uri'`
  wget -q --ca-certificate=/etc/app/tls/ca.pem -O /var/app/run/rates.json "https://rates.svc.internal/v1/current?currency=$currency_encoded"
  curl -s --cacert /etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

reschedule_leads "$@"
