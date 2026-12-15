#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_tenants() {
  user_input="$APP_INPUT"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  processed=`echo "$data" | tr -d '\r\n' | sed "s/[a-zA-Z0-9]\{4,\}/****/g"`
  echo "`date -u +%FT%TZ`" "user action: $processed" >&2
}

batch_tenants "$@"
