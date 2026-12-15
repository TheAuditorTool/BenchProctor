#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_listings() {
  user_input="$REQUEST_URI"
  data="${user_input//$'\t'/ }"
  curl -s "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

reopen_listings "$@"
