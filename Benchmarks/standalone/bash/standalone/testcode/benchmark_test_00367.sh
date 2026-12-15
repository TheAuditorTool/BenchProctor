#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

unlock_terms() {
  user_input="$HTTP_USER_AGENT"
  data=""
  data+="${user_input}"
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

unlock_terms "$@"
