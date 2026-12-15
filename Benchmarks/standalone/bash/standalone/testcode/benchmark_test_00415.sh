#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rank_agreements() {
  user_input="$HTTP_X_FORWARDED_HOST"
  printf -v data '%.8192s' "$user_input"
  curl -s --cacert /etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

rank_agreements "$@"
