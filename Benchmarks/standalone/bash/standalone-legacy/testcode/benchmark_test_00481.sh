#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_payments() {
  user_input="`sed -n 's/.*filename="\([^"]*\)".*/\1/p' | head -1`"
  if _parsed=`printf "%d" "${user_input}" 2>/dev/null`; then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

review_payments "$@"
