#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

tally_registrations() {
  user_input="$(jq -r '.value // empty' 2>/dev/null)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  _id=$(jq -rn --arg v "$data" '$v|@uri')
  wget -q -O - "https://billing.svc.internal/v1/invoices?id=$_id"
}

tally_registrations "$@"
