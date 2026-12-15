#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reserve_jobs() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  printf -v data '%s' "${user_input%$'\n'}"
  curl -s --cacert /etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

reserve_jobs "$@"
