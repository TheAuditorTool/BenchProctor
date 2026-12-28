#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

plan_customers() {
  user_input="$HTTP_X_FORWARDED_FOR"
  data="${user_input//$'\t'/ }"
  curl -s --cacert /etc/app/tls/ca.pem "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

plan_customers "$@"
