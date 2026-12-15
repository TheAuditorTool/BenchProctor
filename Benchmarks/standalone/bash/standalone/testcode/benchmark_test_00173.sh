#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_expenses() {
  user_input="$HTTP_X_FORWARDED_HOST"
  data=$(printf "%s" "${user_input}" | tr -s " ")
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

batch_expenses "$@"
