#!/bin/bash
# SPDX-License-Identifier: Apache-2.0

review_surveys() {
  user_input="$REQUEST_URI"
  data=""
  IFS="," read -r -d '' -a _tokens < <(printf '%s' "${user_input}") || true
  for token in "${_tokens[@]}"; do data+="${data:+,}${token}"; done
  echo -n "$data" | sha256sum
}

review_surveys "$@"
