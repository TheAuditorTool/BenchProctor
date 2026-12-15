#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

schedule_batches() {
  user_input="$HTTP_USER_AGENT"
  _capture_re='^(.*)$'
  if [[ $user_input =~ $_capture_re ]]; then data="${BASH_REMATCH[1]}"; else data=""; fi
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

schedule_batches "$@"
