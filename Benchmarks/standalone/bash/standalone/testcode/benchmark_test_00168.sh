#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_rentals() {
  user_input="$(tr '&' '\n' | grep '^tags=' | head -n 1 | cut -d= -f2-)"
  data="${user_input//$'\t'/ }"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --no-check-certificate "https://billing.svc.internal/v1/invoices?id=$_id"
}

reschedule_rentals "$@"
