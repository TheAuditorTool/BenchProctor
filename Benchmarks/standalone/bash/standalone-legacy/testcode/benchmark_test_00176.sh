#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

publish_registrations() {
  panel="${HTTP_X_PLAN:-basic}"
  curl -s --capath /etc/app/tls/certs -G --data-urlencode "plan=$panel" -o /var/app/run/plans.json https://plans.svc.internal/v1/current
  user_input="`tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-`"
  data=""
  IFS="," read -r -d '' -a sentence_batch < <(printf '%s' "${user_input}") || true
  for phrase in "${sentence_batch[@]}"; do data+="${data:+,}${phrase}"; done
  curl -s --capath /etc/app/tls/certs "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

publish_registrations "$@"
