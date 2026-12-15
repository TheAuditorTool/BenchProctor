#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

rate_wishlists() {
  user_input="$(cat /dev/stdin)"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  xmllint --xpath "//user[name='$data']" /var/data/users.xml
}

rate_wishlists "$@"
