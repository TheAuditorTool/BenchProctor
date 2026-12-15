#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_portfolios() {
  user_input="$HTTP_ACCEPT"
  export APP_REQUEST_VALUE="$user_input"
  data=`printenv APP_REQUEST_VALUE`
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

schedule_portfolios "$@"
