#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

show_receipts() {
  user_input="`jq -r '.item.value // empty' 2>/dev/null`"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

show_receipts "$@"
