#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reschedule_fleets() {
  user_input="$(sed -n '/^\r*$/{n;s/\r$//;p;q}')"
  data="${user_input:0:1048576}"
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - --ca-directory=/etc/app/tls/certs "https://billing.svc.internal/v1/invoices?id=$_id"
}

reschedule_fleets "$@"
