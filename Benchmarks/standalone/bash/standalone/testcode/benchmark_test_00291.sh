#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

list_promotions() {
  user_input="$(tr '&' '\n' | grep '^field=' | cut -d= -f2-)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  xmlstarlet sel -t -v "//user[name='$data']/email" /var/data/users.xml
}

list_promotions "$@"
