#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

price_vehicles() {
  user_input="$HTTP_ACCEPT"
  data="${user_input//$'\t'/ }"
  curl -s "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

price_vehicles "$@"
