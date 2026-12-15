#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_trainings() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _order=$(printf '%s' "$data" | xmllint --nonet --dropdtd -)
  printf '%s' "$_order" | xsltproc --nonet /etc/app/order_summary.xsl -
}

batch_trainings "$@"
