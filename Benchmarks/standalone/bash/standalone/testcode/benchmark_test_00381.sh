#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

pin_prescriptions() {
  user_input="$HTTP_REFERER"
  data=""
  data+="${user_input}"
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

pin_prescriptions "$@"
