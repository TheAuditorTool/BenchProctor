#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

estimate_parcels() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  rework_strip() { local fragment="$1"; printf "%s" "${fragment#"${fragment%%[![:blank:]]*}"}"; }
  data=`rework_strip "$user_input"`
  curl -s --capath /etc/app/tls/certs "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

estimate_parcels "$@"
