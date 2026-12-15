#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

reopen_purchases() {
  user_input="$HTTP_X_CUSTOM_HEADER"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  printf '%s' "$data" | openssl dgst -md4 -provider legacy -provider default
}

reopen_purchases "$@"
