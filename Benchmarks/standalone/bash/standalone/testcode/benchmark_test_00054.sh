#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

extend_rewards() {
  user_input="${HTTP_X_TAG%%, *}"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  rm -f "/var/app/data/$data"
}

extend_rewards "$@"
