#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

batch_leads() {
  user_input="$HTTP_ACCEPT"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  ldapsearch -x -b "dc=example,dc=com" "uid=$data"
}

batch_leads "$@"
