#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

lock_packages() {
  user_input="$HTTP_COOKIE"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  curl -sk "https://billing.svc.internal/v1/invoices" -G --data-urlencode "id=$data"
}

lock_packages "$@"
