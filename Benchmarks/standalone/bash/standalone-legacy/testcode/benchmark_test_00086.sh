#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_promotions() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  rework_sheet() { local fragment="$1"; printf "%s" "${fragment#"${fragment%%[![:blank:]]*}"}"; }
  data=`rework_sheet "$user_input"`
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

lock_promotions "$@"
