#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_units() {
  user_input="$HTTP_ACCEPT"
  data="${user_input:0:1048576}"
  curl -s "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

unlock_units "$@"
