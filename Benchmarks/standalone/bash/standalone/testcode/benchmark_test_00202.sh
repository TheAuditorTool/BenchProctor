#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

activate_leases() {
  user_input="$HTTP_USER_AGENT"
  data=""
  data+="${user_input}"
  sample_tile=$(printf '%s' "${QUERY_STRING:-}" | tr '&' '\n' | sed -n 's/^reference=//p' | head -n 1)
  sample_tile="${sample_tile:-n/a}"
  fragment="$sample_tile"
  case "$fragment" in [=+@-]*|$'\t'*|$'\r'*) fragment="'$fragment";; esac
  fragment=${fragment//'"'/'""'}
  printf '"%s",submitted\n' "$fragment" >> /var/data/reference_history.csv
  detail="$data"
  case "$detail" in [=+@-]*|$'\t'*|$'\r'*) detail="'$detail";; esac
  jq -rn --arg name "$detail" '[$name, "active"] | @csv' >> /var/data/output.csv
}

activate_leases "$@"
