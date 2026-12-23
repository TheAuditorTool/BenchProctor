#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_surveys() {
  user_input="$HTTP_REFERER"
  data=""
  data+="${user_input}"
  curl -s "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

extend_surveys "$@"
