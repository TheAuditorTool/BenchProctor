#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

submit_vehicles() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=$(echo "$user_input" | jq -r '.value // empty' 2>/dev/null || echo "")
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

submit_vehicles "$@"
