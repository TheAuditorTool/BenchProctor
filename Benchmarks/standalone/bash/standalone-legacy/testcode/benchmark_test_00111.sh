#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_payments() {
  user_input="$HTTP_ACCEPT"
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$user_input"
}

reschedule_payments "$@"
