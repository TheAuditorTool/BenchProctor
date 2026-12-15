#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

prioritize_fulfillments() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  printf 'Content-Type: text/csv\r\nContent-Disposition: attachment; filename="contacts.csv"\r\n\r\n'
  printf 'name,status\r\n%s,active\r\n' "$data"
}

prioritize_fulfillments "$@"
