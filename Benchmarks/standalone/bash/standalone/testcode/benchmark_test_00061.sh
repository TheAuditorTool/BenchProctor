#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

resume_refunds() {
  user_input="$(jq -r '.variables.input // empty' 2>/dev/null)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  jq -rn --arg name "$data" '[$name, "active"] | @csv' >> /var/data/output.csv
}

resume_refunds "$@"
