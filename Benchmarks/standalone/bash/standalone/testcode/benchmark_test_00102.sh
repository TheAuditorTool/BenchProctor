#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_purchases() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data="${user_input:0:1048576}"
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

extend_purchases "$@"
