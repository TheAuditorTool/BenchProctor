#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

notify_positions() {
  user_input="$REQUEST_URI"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  echo -n "$data" | md5sum
}

notify_positions "$@"
