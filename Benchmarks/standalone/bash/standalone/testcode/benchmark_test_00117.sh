#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reassign_refunds() {
  user_input="$(cat /dev/stdin)"
  if _parsed=$(printf "%d" "${user_input}" 2>/dev/null); then
    data="$_parsed"
  else
    data="${user_input}"
  fi
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

reassign_refunds "$@"
